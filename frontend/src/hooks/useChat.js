import { useState, useEffect, useCallback, useRef } from 'react';
import { chatService } from '../services/chatService';
import { STORAGE_KEYS } from '../constants';

const SUGGESTED_QUESTIONS = [
  'What are your shipping options?',
  'How do I return a product?',
  'What payment methods do you accept?',
  'How can I track my order?',
];

export function useChat() {
  const [messages, setMessages] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const messagesEndRef = useRef(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEYS.TOKEN)) {
      loadHistory();
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      setTimeout(scrollToBottom, 100);
    }
  }, [messages, isOpen, scrollToBottom]);

  const loadHistory = async () => {
    try {
      const res = await chatService.getHistory();
      const history = res.data.data || [];
      setMessages(history);
      if (history.length > 0) {
        setShowSuggestions(false);
      }
    } catch (err) {
      console.error('Failed to load chat history:', err);
    }
  };

  const sendMessage = async (content) => {
    if (!content.trim() || isLoading) return;

    const tempId = `temp-${Date.now()}`;
    const userMessage = {
      id: tempId,
      content: content.trim(),
      role: 'user',
      created_at: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setShowSuggestions(false);
    setIsLoading(true);
    setError(null);

    try {
      const res = await chatService.sendMessage(content.trim());
      const botMsg = res.data.data.bot_response;
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      const errorMsg =
        err.response?.data?.message || 'Failed to send message. Please try again.';
      setError(errorMsg);
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === tempId ? { ...msg, error: true } : msg
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  const clearHistory = async () => {
    try {
      await chatService.clearHistory();
      setMessages([]);
      setShowSuggestions(true);
      setError(null);
    } catch (err) {
      console.error('Failed to clear history:', err);
    }
  };

  const toggleChat = () => {
    setIsOpen((prev) => !prev);
    if (!isOpen) {
      setError(null);
    }
  };

  return {
    messages,
    isOpen,
    isLoading,
    error,
    showSuggestions,
    suggestedQuestions: SUGGESTED_QUESTIONS,
    messagesEndRef,
    sendMessage,
    clearHistory,
    toggleChat,
    setIsOpen,
    scrollToBottom,
  };
}
