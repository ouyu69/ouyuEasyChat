import { randomUUID } from 'node:crypto';
import { memoryDb, nowIso } from '../utils/db.js';

export function addSegment(messageId, seq, delta) {
  const row = { id: randomUUID(), messageId, seq, delta, receivedAt: nowIso() };
  memoryDb.segments.push(row);
  return row;
}

export function listSegments(messageId) {
  return memoryDb.segments.filter((s) => s.messageId === messageId).sort((a, b) => a.seq - b.seq);
}
