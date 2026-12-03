import { timingSafeEqual } from 'node:crypto';
import { loadConfig } from '../../../server/src/config.js';
import { createSupabaseApi } from '../../../server/src/supabase.js';
import { createTelegramApi } from '../../../server/src/telegram.js';
import { sendCustomerSmsOnce } from '../../../server/src/customer-sms.js';

function extendExactDeadline(currentEnd, oldDate, newDate) {
  if (!currentEnd) return null;
  const extraDays = Math.round((new Date(`${newDate}T00:00:00Z`) - new Date(`${oldDate}T00:00:00Z`)) / 86_400_000);
  return extraDays > 0 ? new Date(Date.parse(currentEnd) + extraDays * 86_400_000).toISOString() : currentEnd;
}

async function notifyManagerAboutPaidOrder(config, order) {
  if (!config.telegramBotToken || !config.adminChatId || !order) return;
  try {
    const isCourier = order.delivery_type === 'delivery';
    const handoff = isCourier
      ? `Доставка: ${order.delivery_address || 'адрес не указан'}\nВремя: ${order.delivery_preferred_time || 'не указано'}\n\nОткройте панель, согласуйте стоимость и время, затем отметьте только фактическую передачу ноутбука курьеру.`
      : `ARCHA POINT: ${order.locker_address || 'не выбран'}\n\nОткройте панель менеджера: создайте B2C-отправление «Интернет-магазин → Постамат» в ArchaPoint, сохраните 6-значный штрихкод, затем передайте ноутбук курьеру для закладки. PIN клиент получит только после закладки.`;
    await createTelegramApi(config.telegramBotToken).sendMessage(config.adminChatId,
      `💳 Оплата подтверждена\n\nЗаявка ${String(order.id).slice(0, 8).toUpperCase()} · ${order.customer_name || 'Клиент'}\n${handoff}`
    );
  } catch (error) { console.error('Paid order manager notification failed:', error.message); }
}

function equal(left, right) {
  const a = Buffer.from(String(left || ''));
  const b = Buffer.from(String(right || ''));
  return a.length === b.length && timingSafeEqual(a, b);
}

function reply(response, status, body) {
  response.setHeader('Cache-Control', 'no-store');
  return response.status(status).json(body);
}

function sameAccount(left, right) {
  const normalize = value => String(value || '').trim().toUpperCase().replace(/\s+/g, '');
  const expected = normalize(left);
  const received = normalize(right);
  if (!expected || !received) return false;
  return expected === received || expected.replace(/^KGS/, '') === received.replace(/^KGS/, '');
}

function paymentPayloadObject(value) {
  if (value && typeof value === 'object' && !Array.isArray(value)) return value;
  if (typeof value !== 'string') return {};
  try {
    const parsed = JSON.parse(value);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

function bishkekDateTime(value) {
  if (!value) return '';
  return new Intl.DateTimeFormat('ru-RU', { timeZone:'Asia/Bishkek', day:'numeric', month:'long', year:'numeric', hour:'2-digit', minute:'2-digit' }).format(new Date(value));
}

async function notifyCustomerPaymentConfirmed(config, database, order, payment) {
  if (!order || !payment) return false;
  const reference = String(order.id || '').slice(0, 8).toUpperCase();
  const amount = Number(payment.amount || 0).toLocaleString('ru-RU');
  const isExtension = payment.purpose === 'extension';
  const text = isExtension
    ? `RENTOP.KG: продление по заявке ${reference} оплачено. Новый срок аренды — до ${bishkekDateTime(order.rental_ends_at) || order.rental_end_date} (Бишкек).`
    : payment.purpose === 'reservation'
      ? `RENTOP.KG: предоплата по заявке ${reference} (${amount} сом) подтверждена. Ноутбук закреплён за вами на выбранные даты. Остаток оплаты появится перед выдачей.`
      : `RENTOP.KG: оплата по заявке ${reference} (${amount} сом) подтверждена. Мы готовим выдачу и сообщим о следующем шаге.`;
  return sendCustomerSmsOnce({
    config, database, order,
    eventType:`customer_sms_payment_confirmed_${payment.id || payment.operation_id || 'unknown'}`,
    text,
    metadata:{ payment_id:payment.id || null, purpose:payment.purpose || 'rental', amount:Number(payment.amount) }
  });
}

export default async function handler(request, response) {
  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    return reply(response, 405, { error:'Method not allowed.' });
  }
  let config;
  try { config = loadConfig(); } catch { return reply(response, 503, { error:'Service unavailable.' }); }
  const received = String(request.headers.authorization || '').replace(/^(?:Bearer\s+)+/i, '').trim();
  if (!config.bakai.webhookBearerToken || !equal(received, config.bakai.webhookBearerToken)) {
    console.warn('Bakai webhook rejected: bearer token does not match the configured secret.');
    return reply(response, 401, { error:'Unauthorized.' });
  }

  try {
    const payload = request.body && typeof request.body === 'object' ? request.body : {};
    const operationId = String(payload.operationID || payload.transactionID || '').trim();
    const state = String(payload.operationState || '').toLowerCase();
    const amount = Number(payload.amount);
    if (!operationId || state !== 'success' || !Number.isFinite(amount) || amount <= 0) return reply(response, 400, { error:'Invalid payment payload.' });
    if (config.bakai.accountNo && !sameAccount(payload.accountNo, config.bakai.accountNo)) return reply(response, 400, { error:'Unexpected account.' });

    const database = createSupabaseApi(config);
    const payment = await database.getPaymentByOperationId(operationId);
    if (!payment) return reply(response, 404, { error:'Payment not found.' });
    if (Math.round(Number(payment.amount) * 100) !== Math.round(amount * 100)) return reply(response, 400, { error:'Unexpected amount.' });
    if (payment.status === 'paid') return reply(response, 200, { ok:true, duplicate:true });
    if (payment.status !== 'awaiting_payment') {
      await database.createEvent({ order_id:payment.order_id, event_type:'bakai_payment_received_after_revocation', actor_type:'bank', metadata:{ operation_id:operationId, payment_status:payment.status, amount } }).catch(error => console.error('Bakai revoked payment audit event failed:', error.message));
      return reply(response, 200, { ok:true, ignored:true });
    }

    const now = new Date().toISOString();
    const bankElqrId = String(payload.elqrID || payload.elqrId || payload.qrTransactionID || '').trim() || null;
    await database.updateOrderPayment(payment.id, {
      status:'paid',
      bank_elqr_id:bankElqrId,
      bank_transaction_id:String(payload.qrTransactionID || payload.transactionID || '').trim() || null,
      // Preserve the invoice breakdown created by the manager. The bank
      // response is attached under its own key instead of replacing it, so
      // the customer receipt can still show delivery separately.
      bank_payload:{ ...paymentPayloadObject(payment.bank_payload), bank_webhook:payload },
      paid_at:now
    });
    const order = await database.getOrder(payment.order_id);
    if (payment.purpose === 'extension' && order && payment.proposed_return_date) {
      const start = new Date(`${order.rental_start_date}T00:00:00Z`);
      const end = new Date(`${payment.proposed_return_date}T00:00:00Z`);
      const rentalDays = Math.max(1, Math.round((end - start) / 86_400_000));
      const rentalEndsAt = extendExactDeadline(order.rental_ends_at, order.rental_end_date, payment.proposed_return_date);
      const customerRequest = payment.request_id ? (await database.listCustomerRequests(order.id)).find(item => item.id === payment.request_id) : null;
      const patch = { rental_end_date:payment.proposed_return_date, rental_days:rentalDays, total_amount:Number(order.total_amount || 0) + Number(payment.amount || 0), ...(rentalEndsAt ? { rental_ends_at:rentalEndsAt } : {}) };
      if (customerRequest?.kind === 'replacement') {
        const replacementLaptop = await database.getLaptop(customerRequest.replacement_laptop_id);
        if (!replacementLaptop || replacementLaptop.category !== 'rent') throw new Error('Replacement laptop is no longer available.');
        patch.replacement_pending_laptop_id = replacementLaptop.id;
        patch.replacement_exchange_status = 'awaiting_exchange';
      }
      const updatedOrder = await database.updateOrder(order.id, patch);
      if (payment.request_id) await database.updateCustomerRequest(payment.request_id, customerRequest?.kind === 'replacement' ? { status:'in_progress' } : { status:'resolved', resolved_at:now });
      await database.createEvent({ order_id:payment.order_id, event_type:'bakai_extension_payment_confirmed_webhook', actor_type:'bank', metadata:{ operation_id:operationId, elqr_id:bankElqrId, amount, proposed_return_date:payment.proposed_return_date, request_kind:customerRequest?.kind || 'extension', replacement_laptop_id:customerRequest?.replacement_laptop_id || null } }).catch(error => console.error('Bakai extension payment audit failed:', error.message));
      await notifyCustomerPaymentConfirmed(config, database, updatedOrder || { ...order, ...patch }, payment);
    } else {
      const breakdown = paymentPayloadObject(payment.bank_payload).breakdown || {};
      const groupId = String(breakdown.order_group_id || '').trim();
      const groupedOrders = groupId ? await database.listOrdersByGroupId(groupId).catch(() => []) : [];
      const paidOrders = groupedOrders.length ? groupedOrders : order ? [order] : [];
      const confirmedOrders = [];
      for (const item of paidOrders) {
        if (payment.purpose === 'reservation' && item.status === 'awaiting_payment') {
          const reserved = await database.updateOrder(item.id, {
            status:'reserved', reservation_amount:Number(payment.amount || 0), reservation_paid_at:now,
            reservation_balance_due_at:`${item.rental_start_date}T00:00:00+06:00`, payment_channel:'bakai',
            payment_receipt_received_at:now, payment_confirmed_at:now, hold_expires_at:null
          });
          confirmedOrders.push(reserved || item);
        } else if (payment.purpose !== 'reservation' && ['awaiting_payment','reserved'].includes(item.status)) {
          const confirmed = await database.updateOrder(item.id, {
            status:'confirmed', payment_channel:'bakai', payment_receipt_received_at:now, payment_confirmed_at:now, hold_expires_at:null
          });
          confirmedOrders.push(confirmed || item);
        } else confirmedOrders.push(item);
        await database.createEvent({ order_id:item.id, event_type:payment.purpose === 'reservation' ? 'bakai_reservation_confirmed_webhook' : 'bakai_payment_confirmed_webhook', actor_type:'bank', metadata:{ operation_id:operationId, elqr_id:bankElqrId, amount, purpose:payment.purpose || 'rental', order_group_id:groupId || null, order_ids:paidOrders.map(grouped => grouped.id) } }).catch(error => console.error('Bakai webhook audit event failed:', error.message));
      }
      if (confirmedOrders.length) await notifyCustomerPaymentConfirmed(config, database, confirmedOrders[0], payment);
      if (confirmedOrders.length && payment.purpose !== 'reservation') await notifyManagerAboutPaidOrder(config, confirmedOrders[0]);
    }
    return reply(response, 200, { ok:true });
  } catch (error) {
    console.error('Bakai webhook failed:', error.message);
    return reply(response, 500, { error:'Temporary processing error.' });
  }
}
