import express from 'express';
import { createConversation, deleteConversation, listConversations, getConversationById } from '../../models/conversationRepository.js';
import { listMessages } from '../../models/messageRepository.js';
import { recordDeletion } from '../../models/deletionActionRepository.js';

export const conversationsRouter = express.Router();

conversationsRouter.get('/conversations', (req, res) => {
  res.json({ items: listConversations(req.user.id) });
});

conversationsRouter.post('/conversations', (req, res) => {
  const c = createConversation(req.user.id, req.body?.title || '新对话');
  res.status(201).json(c);
});

conversationsRouter.delete('/conversations/:conversationId', (req, res) => {
  const requestId = req.header('x-request-id') || `${req.user.id}-${req.params.conversationId}`;
  const deleted = deleteConversation(req.user.id, req.params.conversationId);
  recordDeletion(req.user.id, 'conversation', req.params.conversationId, requestId, deleted ? 'deleted' : 'already_deleted');
  res.json({ ok: true, result: deleted ? 'deleted' : 'already_deleted' });
});

conversationsRouter.get('/conversations/:conversationId/messages', (req, res) => {
  const conversation = getConversationById(req.user.id, req.params.conversationId);
  if (!conversation) return res.status(404).json({ error: { code: 'NOT_FOUND', message: '会话不存在' } });
  res.json({ items: listMessages(req.params.conversationId) });
});
