import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const source = await readFile(new URL('../../api/manager.js', import.meta.url), 'utf8');
const start = source.indexOf("    if (payload.action === 'chief_complete_rental_after_physical_return') {");
const end = source.indexOf("    if (payload.action === 'complete_return_acceptance') {", start);
assert.ok(start >= 0 && end > start, 'return action exists');
const runAction = vm.runInThisContext(`(async function(payload, database, isChiefAdmin, session, config, response, reply, notifyCustomerRentalCompleted) { ${source.slice(start, end)} })`);
const reply = (_response, status, body) => ({ status, body });
const payload = { action:'chief_complete_rental_after_physical_return', orderId:'test', physicalReturnConfirmed:true, returnConditionNote:'Комплект на месте', reason:'Клиент не завершил возврат' };
const order = { id:'test', status:'in_use', updated_at:'2026-12-25T00:00:00Z' };
const events = [];
let updates = 0;
let notifications = 0;
const db = {
  getOrder:async () => order,
  listOrderDocuments:async () => [],
  listCustomerRequests:async () => [],
  updateOrderIfUnchanged:async (_id, status, updatedAt, patch) => { assert.equal(status, 'in_use'); assert.equal(updatedAt, order.updated_at); updates++; return { ...order, ...patch }; },
  createEvent:async event => { events.push(event); }
};
const invoke = (data, chief = true) => runAction(data, db, chief, { phone:'manager' }, {}, {}, reply, async () => { notifications++; });
assert.equal((await invoke(payload, false)).status, 403);
assert.equal((await invoke({ ...payload, physicalReturnConfirmed:false })).status, 400);
assert.equal((await invoke({ ...payload, returnConditionNote:'' })).status, 400);
assert.equal(updates, 0);
const result = await invoke(payload);
assert.equal(result.status, 200);
assert.equal(result.body.order.status, 'completed');
assert.equal(result.body.order.return_condition_note, payload.returnConditionNote);
assert.equal(events[0].metadata.return_video_status, 'not_provided');
assert.equal(notifications, 1);
order.status = 'completed';
assert.equal((await invoke(payload)).status, 409);
assert.equal(updates, 1);
process.stdout.write('Manual physical return: authorization, validation, completion and duplicate protection passed.\n');
