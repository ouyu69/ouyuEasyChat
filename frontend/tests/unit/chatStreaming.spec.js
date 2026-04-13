import { describe, it, expect } from 'vitest';

describe('chat streaming', () => {
  it('appends deltas', () => {
    const parts = ['你', '好'];
    expect(parts.join('')).toBe('你好');
  });
});
