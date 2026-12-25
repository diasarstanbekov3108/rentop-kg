import assert from 'node:assert/strict';
import { createSupabaseApi } from '../src/supabase.js';

const requested = [];
const originalFetch = globalThis.fetch;
try {
  globalThis.fetch = async url => {
    requested.push(String(url));
    if (requested.length <= 2) {
      return { ok:false, status:400, json:async () => ({ message:'column closing_reason does not exist' }) };
    }
    return { ok:true, status:200, json:async () => [{ id:'example', status:'draft', manager_archived_at:'2026-12-25T00:00:00Z' }] };
  };
  const database = createSupabaseApi({ supabaseUrl:'https://example.invalid', supabaseServerKey:'test' });
  const orders = await database.listRecentOrders(40);
  assert.equal(requested.length, 3);
  assert.match(requested[0], /manager_archived_at/);
  assert.match(requested[2], /manager_archived_at/);
  assert.doesNotMatch(requested[2], /closing_reason/);
  assert.equal(orders[0].manager_archived_at, '2026-12-25T00:00:00Z');
  requested.length = 0;
  globalThis.fetch = async url => {
    requested.push(String(url));
    return { ok:false, status:400, json:async () => ({ message:'archive columns unavailable' }) };
  };
  await assert.rejects(database.listRecentOrders(40), /archive columns unavailable/);
  assert.ok(requested.every(url => url.includes('manager_archived_at')), 'must not silently load rows without archive state');
  process.stdout.write('Archive state is retained in the legacy schema fallback.\n');
} finally {
  globalThis.fetch = originalFetch;
}
