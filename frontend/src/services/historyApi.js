import { chatApi } from './chatApi';

export const historyApi = {
  listConversations: chatApi.listConversations,
  listMessages: chatApi.listMessages,
  deleteConversation: chatApi.deleteConversation,
  deleteMessage: chatApi.deleteMessage
};
