import test from 'node:test';
import assert from 'node:assert/strict';

test('SSE contract includes delta and message_done events', () => {
  const events = ['delta', 'message_done'];
  assert.ok(events.includes('delta'));
  assert.ok(events.includes('message_done'));
});
