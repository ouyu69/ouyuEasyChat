import express from 'express';
import { getConversationById } from '../../models/conversationRepository.js';
import { getMessageById, updateMessage } from '../../models/messageRepository.js';
import { streamAssistantReply } from '../../services/streamOrchestrator.js';

export const streamRouter = express.Router();

streamRouter.get('/conversations/:conversationId/stream/:messageId', async (req, res) => {
  const conversation = getConversationById(req.user.id, req.params.conversationId);
  if (!conversation) return res.status(404).json({ error: { code: 'NOT_FOUND', message: '会话不存在' } });

  const message = getMessageById(req.params.messageId);
  if (!message) return res.status(404).json({ error: { code: 'NOT_FOUND', message: '消息不存在' } });

  const history = (req.query.prompt || '').toString();
  updateMessage(req.params.messageId, { status: 'streaming' });

  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  await streamAssistantReply({
    messageId: req.params.messageId,
    userMessageContent: history,
    res
  });
});
