import { useRef } from 'react';
import { Box, Fab, Paper, Fade } from '@mui/material';
import ChatIcon from '@mui/icons-material/Chat';
import ChatHeader from './ChatHeader';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';
import TypingIndicator from './TypingIndicator';
import { useChat } from '../../hooks/useChat';

export default function ChatWidget() {
  const {
    messages,
    isOpen,
    isLoading,
    error,
    showSuggestions,
    suggestedQuestions,
    messagesEndRef,
    sendMessage,
    clearHistory,
    toggleChat,
  } = useChat();

  const chatBodyRef = useRef(null);

  const handleSuggestionClick = (question) => {
    sendMessage(question);
  };

  return (
    <>
      <style>{`
        @keyframes typingBounce {
          0%, 80%, 100% { transform: scale(0.6); opacity: 0.4; }
          40% { transform: scale(1); opacity: 1; }
        }
        .chat-widget-scroll::-webkit-scrollbar {
          width: 4px;
        }
        .chat-widget-scroll::-webkit-scrollbar-track {
          background: transparent;
        }
        .chat-widget-scroll::-webkit-scrollbar-thumb {
          background: #c4c4c4;
          border-radius: 4px;
        }
        .chat-widget-scroll::-webkit-scrollbar-thumb:hover {
          background: #a8a8a8;
        }
      `}</style>

      {/* Floating Action Button */}
      <Fab
        color="primary"
        aria-label="open chat"
        onClick={toggleChat}
        sx={{
          position: 'fixed',
          bottom: 24,
          right: 24,
          zIndex: 1300,
          width: 56,
          height: 56,
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          boxShadow: '0 4px 20px rgba(102,126,234,0.4)',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            transform: 'scale(1.1)',
            boxShadow: '0 6px 24px rgba(102,126,234,0.5)',
            background: 'linear-gradient(135deg, #764ba2 0%, #667eea 100%)',
          },
          '& .MuiFab-label': {
            transition: 'transform 0.3s ease',
          },
        }}
      >
        <ChatIcon />
      </Fab>

      {/* Chat Panel */}
      <Fade in={isOpen} timeout={300}>
        <Paper
          elevation={12}
          sx={{
            position: 'fixed',
            bottom: 96,
            right: 24,
            zIndex: 1300,
            width: 380,
            height: 560,
            maxWidth: 'calc(100vw - 48px)',
            maxHeight: 'calc(100vh - 120px)',
            display: 'flex',
            flexDirection: 'column',
            borderRadius: 3,
            overflow: 'hidden',
            boxShadow: '0 12px 48px rgba(0,0,0,0.15)',
            transformOrigin: 'bottom right',
            '@media (max-width: 480px)': {
              width: 'calc(100vw - 32px)',
              right: 16,
              bottom: 80,
              height: 'calc(100vh - 100px)',
              maxHeight: 'calc(100vh - 100px)',
              borderRadius: 2,
            },
          }}
        >
          <ChatHeader
            onClose={toggleChat}
            onClear={clearHistory}
            messageCount={messages.length}
          />

          {/* Messages Area */}
          <Box
            ref={chatBodyRef}
            className="chat-widget-scroll"
            sx={{
              flex: 1,
              overflowY: 'auto',
              bgcolor: '#fafafa',
              py: 1,
            }}
          >
            {error && (
              <Box
                sx={{
                  mx: 2,
                  mb: 1,
                  p: 1,
                  bgcolor: 'error.light',
                  color: 'error.contrastText',
                  borderRadius: 1,
                  textAlign: 'center',
                  fontSize: 13,
                }}
              >
                {error}
              </Box>
            )}

            {messages.length === 0 && !isLoading && (
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '100%',
                  px: 3,
                  textAlign: 'center',
                  color: 'text.secondary',
                }}
              >
                <Box
                  sx={{
                    width: 64,
                    height: 64,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #e0e7ff 0%, #f0e6ff 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mb: 2,
                  }}
                >
                  <ChatIcon sx={{ fontSize: 32, color: '#667eea' }} />
                </Box>
                <Box sx={{ fontSize: 15, fontWeight: 600, color: 'text.primary', mb: 0.5 }}>
                  Hi! How can we help you?
                </Box>
                <Box sx={{ fontSize: 13, mb: 2 }}>
                  Ask us anything about our products, orders, or services.
                </Box>
              </Box>
            )}

            {messages.length > 0 &&
              messages.map((msg, idx) => (
                <ChatMessage
                  key={msg.id}
                  message={msg}
                  prevMessage={idx > 0 ? messages[idx - 1] : null}
                />
              ))}

            {isLoading && <TypingIndicator />}

            {/* Suggested Questions */}
            {showSuggestions && messages.length === 0 && (
              <Box sx={{ px: 2, pb: 1 }}>
                <Box
                  sx={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 0.75,
                    justifyContent: 'center',
                  }}
                >
                  {suggestedQuestions.map((question, idx) => (
                    <Box
                      key={idx}
                      onClick={() => handleSuggestionClick(question)}
                      sx={{
                        px: 1.5,
                        py: 0.75,
                        bgcolor: 'white',
                        border: '1px solid',
                        borderColor: 'primary.light',
                        borderRadius: 3,
                        fontSize: 12,
                        color: 'primary.main',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                        '&:hover': {
                          bgcolor: 'primary.main',
                          color: 'white',
                          borderColor: 'primary.main',
                        },
                      }}
                    >
                      {question}
                    </Box>
                  ))}
                </Box>
              </Box>
            )}

            <div ref={messagesEndRef} />
          </Box>

          <ChatInput onSend={sendMessage} isLoading={isLoading} />
        </Paper>
      </Fade>
    </>
  );
}
