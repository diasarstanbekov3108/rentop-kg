import { createNikitaSmsClient } from './sms.js';
import { createTelegramApi } from './telegram.js';

// Transactional messages are recorded as order events.  The event key includes
// the payment/request id when applicable, so a retrying bank webhook cannot
// charge us for sending the same SMS twice, while a later extension can still
// notify the customer normally.
export async function sendCustomerSmsOnce({ config, database, order, eventType, text, metadata = {} }) {
  if (!config?.nikitaSms?.enabled || !order?.customer_phone || !eventType || !text) return false;
  try {
    if (await database.hasOrderEvent(order.id, eventType)) return false;
    await createNikitaSmsClient(config.nikitaSms).send({ phone:order.customer_phone, text });
    await database.createEvent({
      order_id:order.id,
      event_type:eventType,
      actor_type:'system',
      metadata:{ channel:'sms', ...metadata }
    });
    return true;
  } catch (error) {
    console.error(`Customer SMS ${eventType} failed:`, error.message);
    // A customer must not discover a failed operational notification before
    // the manager does. One alert per concrete message type keeps Telegram
    // useful during a provider outage instead of turning it into a flood.
    const failureEvent = `customer_sms_failed_${String(eventType).replace(/[^a-z0-9_:-]/gi, '_').slice(0, 120)}`;
    try {
      const alreadyAlerted = await database.hasOrderEvent(order.id, failureEvent);
      if (!alreadyAlerted) {
        await database.createEvent({
          order_id:order.id,
          event_type:failureEvent,
          actor_type:'system',
          metadata:{ channel:'sms', source_event:eventType, error:String(error.message || 'Unknown SMS error').slice(0, 500) }
        });
        if (config?.telegramBotToken && config?.adminChatId) {
          await createTelegramApi(config.telegramBotToken).sendMessage(
            config.adminChatId,
            `⚠️ Rentop: не отправлено важное SMS\nЗаявка ${String(order.id).slice(0, 8).toUpperCase()} · ${eventType}\nПричина: ${String(error.message || 'неизвестна').slice(0, 300)}\nПанель: ${config.publicAppUrl}/manager`
          );
        }
      }
    } catch (alertError) {
      console.error('Customer SMS failure alert failed:', alertError.message);
    }
    return false;
  }
}
