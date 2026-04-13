const BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api';

async function req(path, options = {}) {
  const response = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', 'x-user-id': 'demo-user', ...(options.headers || {}) },
    ...options
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data?.error?.code || 'NETWORK_ERROR');
  return data;
}

export const chatApi = {
  createConversation(title) {
    return req('/conversations', { method: 'POST', body: JSON.stringify({ title }) });
  },
  listConversations() {
    return req('/conversations');
  },
  listMessages(conversationId) {
    return req(`/conversations/${conversationId}/messages`);
  },
  sendMessage(conversationId, content) {
    return req(`/conversations/${conversationId}/messages`, { method: 'POST', body: JSON.stringify({ content }) });
  },
  deleteMessage(messageId) {
    return req(`/messages/${messageId}`, { method: 'DELETE' });
  },
  deleteConversation(conversationId) {
    return req(`/conversations/${conversationId}`, { method: 'DELETE' });
  },
  stream(messageId, conversationId, prompt, onEvent) {
    const es = new EventSource(`${BASE}/conversations/${conversationId}/stream/${messageId}?prompt=${encodeURIComponent(prompt)}`);
    es.addEventListener('delta', (e) => onEvent('delta', JSON.parse(e.data)));
    es.addEventListener('message_done', (e) => {
      onEvent('done', JSON.parse(e.data));
      es.close();
    });
    es.addEventListener('error', () => {
      onEvent('error', { code: 'STREAM_FAILED' });
      es.close();
    });
    return es;
  }
};
