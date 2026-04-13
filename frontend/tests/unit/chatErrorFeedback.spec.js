import { describe, it, expect } from 'vitest';
import { ERROR_MESSAGES } from '../../src/constants/errorMessages';

describe('chat error feedback', () => {
  it('contains stream failed message', () => {
    expect(ERROR_MESSAGES.STREAM_FAILED).toBeTruthy();
  });
});
