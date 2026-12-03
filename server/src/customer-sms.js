import { createNikitaSmsClient } from './sms.js';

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
    return false;
  }
}
