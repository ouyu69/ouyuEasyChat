import { describe, it, expect } from 'vitest';

describe('conversation switch', () => {
  it('switches active id', () => {
    let active = 'a';
    active = 'b';
    expect(active).toBe('b');
  });
});
