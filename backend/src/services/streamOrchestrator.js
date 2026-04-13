import { streamChat } from './qwenClient.js';
import { addSegment } from '../models/streamSegmentRepository.js';
import { updateMessage } from '../models/messageRepository.js';
import { logMetric } from '../utils/observability.js';

export async function streamAssistantReply({ messageId, userMessageContent, res }) {
  const startedAt = Date.now();
  let seq = 0;
  let full = '';

  res.write('event: message_start\n');
  res.write(`data: ${JSON.stringify({ messageId })}\n\n`);

  try {
    const messages = [{ role: 'user', content: userMessageContent }];
    for await (const delta of streamChat(messages)) {
      full += delta;
      addSegment(messageId, seq, delta);
      res.write('event: delta\n');
      res.write(`data: ${JSON.stringify({ seq, delta })}\n\n`);
      seq += 1;
      if (seq === 1) {
        logMetric('first_token_ms', Date.now() - startedAt, { messageId });
      }
    }

    updateMessage(messageId, { status: 'done', content: full });
    res.write('event: message_done\n');
    res.write(`data: ${JSON.stringify({ messageId })}\n\n`);
    logMetric('stream_total_ms', Date.now() - startedAt, { messageId });
  } catch (error) {
    updateMessage(messageId, { status: 'error', errorCode: 'STREAM_FAILED' });
    res.write('event: error\n');
    res.write(`data: ${JSON.stringify({ message: '流式输出失败', code: 'STREAM_FAILED' })}\n\n`);
  } finally {
    res.end();
  }
}
