import test from 'node:test';
import assert from 'node:assert/strict';

test('idempotent delete placeholder', () => {
  assert.equal('already_deleted', 'already_deleted');
});
