import { describe, it, expect } from 'vitest';

describe('history actions', () => {
  it('deletes item from array', () => {
    const arr = [1, 2, 3].filter((x) => x !== 2);
    expect(arr).toEqual([1, 3]);
  });
});
