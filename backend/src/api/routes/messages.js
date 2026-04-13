import express from 'express';
import { createMessage, deleteMessage, listMessages } from '../../models/messageRepository.js';
import { getConversationById } from '../../models/conversationRepository.js';
import { createMessageSchema } from '../schemas/chatSchemas.js';
import { recordDeletion } from '../../models/deletionActionRepository.js';

export const messagesRouter = express.Router();

messagesRouter.post('/conversations/:conversationId/messages', (req, res) => {
  const parsed = createMessageSchema.safeParse(req.body || {});
  if (!parsed.success) {
    return res.status(400).json({ error: { code: 'INVALID_INPUT', message: '请输入有效问题' } });
  }

  const conversation = getConversationById(req.user.id, req.params.conversationId);
  if (!conversation) return res.status(404).json({ error: { code: 'NOT_FOUND', message: '会话不存在' } });

  const userMessage = createMessage(req.params.conversationId, 'user', parsed.data.content, 'done');
  const assistantMessage = createMessage(req.params.conversationId, 'assistant', '', 'pending');

  res.status(202).json({ userMessage, assistantMessage });
});

messagesRouter.delete('/messages/:messageId', (req, res) => {
  const requestId = req.header('x-request-id') || `${req.user.id}-${req.params.messageId}`;
  const deleted = deleteMessage(req.params.messageId);
  recordDeletion(req.user.id, 'message', req.params.messageId, requestId, deleted ? 'deleted' : 'already_deleted');
  res.json({ ok: true, result: deleted ? 'deleted' : 'already_deleted' });
});

messagesRouter.get('/debug/messages/:conversationId', (req, res) => {
  res.json({ items: listMessages(req.params.conversationId) });
});
