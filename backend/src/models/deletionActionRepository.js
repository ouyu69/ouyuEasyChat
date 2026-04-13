import { randomUUID } from 'node:crypto';
import { memoryDb, nowIso } from '../utils/db.js';

export function recordDeletion(userId, targetType, targetId, requestId, result) {
  const existing = memoryDb.deletions.find((d) => d.requestId === requestId);
  if (existing) return existing;
  const row = { id: randomUUID(), userId, targetType, targetId, requestId, result, createdAt: nowIso() };
  memoryDb.deletions.push(row);
  return row;
}
