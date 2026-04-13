import { defineStore } from 'pinia';
import { chatApi } from '../services/chatApi';
import { ERROR_MESSAGES } from '../constants/errorMessages';
import { perfMetrics } from '../services/perfMetrics';

export const useChatStore = defineStore('chat', {
  state: () => ({
    conversations: [],
    activeConversationId: null,
    messages: [],
    input: '',
    error: '',
    activeStream: null
  }),
  actions: {
    async loadConversations() {
      const data = await chatApi.listConversations();
      this.conversations = data.items || [];
      if (!this.activeConversationId && this.conversations[0]) {
        this.activeConversationId = this.conversations[0].id;
      }
    },
    async createConversation() {
      const c = await chatApi.createConversation('新对话');
      this.conversations.unshift(c);
      this.activeConversationId = c.id;
      this.messages = [];
    },
    async switchConversation(id) {
      this.activeConversationId = id;
      perfMetrics.start('history-load');
      const data = await chatApi.listMessages(id);
      this.messages = data.items || [];
      perfMetrics.end('history-load');
    },
    async sendMessage() {
      const content = this.input.trim();
      if (!content) {
        this.error = ERROR_MESSAGES.INVALID_INPUT;
        return;
      }
      this.error = '';
      if (!this.activeConversationId) await this.createConversation();

      try {
        perfMetrics.start('first-token');
        const result = await chatApi.sendMessage(this.activeConversationId, content);
        this.messages.push(result.userMessage, result.assistantMessage);
        this.input = '';
        const assistantId = result.assistantMessage.id;
        this.activeStream = chatApi.stream(assistantId, this.activeConversationId, content, (type, payload) => {
          const target = this.messages.find((m) => m.id === assistantId);
          if (!target) return;
          if (type === 'delta') {
            if (target.status !== 'streaming') target.status = 'streaming';
            target.content += payload.delta;
            perfMetrics.end('first-token');
          } else if (type === 'done') {
            target.status = 'done';
          } else if (type === 'error') {
            target.status = 'error';
            this.error = ERROR_MESSAGES[payload.code] || ERROR_MESSAGES.STREAM_FAILED;
          }
        });
      } catch (e) {
        this.error = ERROR_MESSAGES[e.message] || ERROR_MESSAGES.NETWORK_ERROR;
      }
    },
    async deleteMessage(id) {
      try {
        await chatApi.deleteMessage(id);
        this.messages = this.messages.filter((m) => m.id !== id);
      } catch {
        this.error = ERROR_MESSAGES.DELETE_FAILED;
      }
    },
    async deleteConversation(id) {
      try {
        await chatApi.deleteConversation(id);
        this.conversations = this.conversations.filter((c) => c.id !== id);
        if (this.activeConversationId === id) {
          this.activeConversationId = this.conversations[0]?.id || null;
          this.messages = this.activeConversationId ? (await chatApi.listMessages(this.activeConversationId)).items || [] : [];
        }
      } catch {
        this.error = ERROR_MESSAGES.DELETE_FAILED;
      }
    }
  }
});
