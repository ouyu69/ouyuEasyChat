import { randomUUID } from 'node:crypto';
import { memoryDb, nowIso } from '../utils/db.js';

export function createConversation(userId, title = '新对话') {
  const now = nowIso();
  const row = {
    id: randomUUID(),
    userId,
    title,
    status: 'active',
    createdAt: now,
    updatedAt: now,
    lastMessageAt: null
  };
  memoryDb.conversations.push(row);
  return row;
}

export function listConversations(userId) {
  return memoryDb.conversations
    .filter((c) => c.userId === userId && c.status !== 'deleted')
    .sort((a, b) => (b.updatedAt > a.updatedAt ? 1 : -1));
}

export function getConversationById(userId, id) {
  return memoryDb.conversations.find((c) => c.userId === userId && c.id === id && c.status !== 'deleted');
}

export function deleteConversation(userId, id) {
  const c = memoryDb.conversations.find((x) => x.userId === userId && x.id === id);
  if (!c || c.status === 'deleted') return false;
  c.status = 'deleted';
  c.updatedAt = nowIso();
  return true;
}
