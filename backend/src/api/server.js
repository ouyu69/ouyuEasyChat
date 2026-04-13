import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { authMiddleware } from '../middleware/auth.js';
import { errorHandler } from '../middleware/errorHandler.js';
import { conversationsRouter } from './routes/conversations.js';
import { messagesRouter } from './routes/messages.js';
import { streamRouter } from './routes/stream.js';

const app = express();
app.use(cors());
app.use(express.json());
app.use(authMiddleware);

app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.use('/api', conversationsRouter);
app.use('/api', messagesRouter);
app.use('/api', streamRouter);
app.use(errorHandler);

const port = Number(process.env.PORT || 3000);
app.listen(port, () => {
  console.log(`Backend started at http://localhost:${port}`);
});
