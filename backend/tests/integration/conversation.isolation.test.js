import test from 'node:test';
import assert from 'node:assert/strict';

test('conversation isolation placeholder', () => {
  const userA = 'a';
  const userB = 'b';
  assert.notEqual(userA, userB);
});
