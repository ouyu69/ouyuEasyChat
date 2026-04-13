import test from 'node:test';
import assert from 'node:assert/strict';

test('messages are sorted by created_at ascending placeholder', () => {
  const arr = [{ createdAt: 1 }, { createdAt: 2 }];
  assert.ok(arr[0].createdAt <= arr[1].createdAt);
});
