import { randomUUID } from 'node:crypto';
import { memoryDb, nowIso } from '../utils/db.js';

export function createMessage(conversationId, role, content, status = 'done') {
  const now = nowIso();
  const row = {
    id: randomUUID(),
    conversationId,
    role,
    content,
    status,
    errorCode: null,
    createdAt: now,
    updatedAt: now
  };
  memoryDb.messages.push(row);
  return row;
}

export function listMessages(conversationId) {
  return memoryDb.messages
    .filter((m) => m.conversationId === conversationId && m.status !== 'deleted')
    .sort((a, b) => (a.createdAt > b.createdAt ? 1 : -1));
}

export function getMessageById(id) {
  return memoryDb.messages.find((m) => m.id === id);
}

export function updateMessage(id, patch) {
  const m = getMessageById(id);
  if (!m) return null;
  Object.assign(m, patch, { updatedAt: nowIso() });
  return m;
}

export function deleteMessage(id) {
  const m = getMessageById(id);
  if (!m || m.status === 'deleted') return false;
  m.status = 'deleted';
  m.updatedAt = nowIso();
  return true;
}
