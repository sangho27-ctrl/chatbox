import { api } from '../api/axios';

export const chatService = {
  sendMessage: (message) => {
    return api.post('/chat/send', { message });
  },

  getHistory: () => {
    return api.get('/chat/history');
  },

  clearHistory: () => {
    return api.delete('/chat/clear');
  },
};
