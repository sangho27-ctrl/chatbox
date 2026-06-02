import { Avatar, Box, Typography } from '@mui/material';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import PersonIcon from '@mui/icons-material/Person';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

function formatTime(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  if (d.toDateString() === today.toDateString()) return 'Today';
  if (d.toDateString() === yesterday.toDateString()) return 'Yesterday';
  return d.toLocaleDateString([], { day: 'numeric', month: 'short' });
}

function shouldShowDate(prevDate, currentDate) {
  if (!prevDate) return true;
  const prev = new Date(prevDate).toDateString();
  const curr = new Date(currentDate).toDateString();
  return prev !== curr;
}

export default function ChatMessage({ message, prevMessage }) {
  const isUser = message.role === 'user';
  const showDate = shouldShowDate(prevMessage?.created_at, message.created_at);

  return (
    <Box sx={{ px: 2, pt: showDate ? 2 : 0.5, pb: 0.5 }}>
      {showDate && (
        <Box sx={{ textAlign: 'center', mb: 1 }}>
          <Typography
            variant="caption"
            sx={{
              bgcolor: 'grey.200',
              color: 'text.secondary',
              px: 1.5,
              py: 0.3,
              borderRadius: 2,
              fontSize: 11,
            }}
          >
            {formatDate(message.created_at)}
          </Typography>
        </Box>
      )}

      <Box
        sx={{
          display: 'flex',
          flexDirection: isUser ? 'row-reverse' : 'row',
          alignItems: 'flex-start',
          gap: 1,
        }}
      >
        <Avatar
          sx={{
            width: 30,
            height: 30,
            bgcolor: isUser ? 'primary.main' : 'secondary.main',
            flexShrink: 0,
            mt: 0.5,
          }}
        >
          {isUser ? <PersonIcon sx={{ fontSize: 18 }} /> : <SmartToyIcon sx={{ fontSize: 18 }} />}
        </Avatar>

        <Box
          sx={{
            maxWidth: '80%',
            bgcolor: isUser ? 'primary.main' : 'grey.100',
            color: isUser ? 'white' : 'text.primary',
            borderRadius: 2,
            borderBottomRightRadius: isUser ? 4 : 2,
            borderBottomLeftRadius: isUser ? 2 : 4,
            px: 1.5,
            py: 1,
            boxShadow: '0 1px 2px rgba(0,0,0,0.06)',
            wordBreak: 'break-word',
            '& p': { m: 0 },
            '& p + p': { mt: 1 },
            '& ul, & ol': { pl: 2.5, my: 0.5 },
            '& li': { mb: 0.25 },
            '& code': {
              bgcolor: isUser ? 'rgba(255,255,255,0.15)' : 'grey.200',
              px: 0.5,
              py: 0.2,
              borderRadius: 0.5,
              fontSize: 13,
            },
            '& pre': {
              bgcolor: isUser ? 'rgba(0,0,0,0.2)' : 'grey.200',
              p: 1.5,
              borderRadius: 1,
              overflow: 'auto',
              fontSize: 13,
              my: 1,
            },
            '& a': {
              color: isUser ? 'rgba(255,255,255,0.9)' : 'primary.main',
            },
          }}
        >
          {isUser ? (
            <Typography sx={{ fontSize: 15, lineHeight: 1.5 }}>{message.content}</Typography>
          ) : (
            <Typography component="div" sx={{ fontSize: 15, lineHeight: 1.5 }}>
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {message.content}
              </ReactMarkdown>
            </Typography>
          )}

          {message.error && (
            <Typography variant="caption" sx={{ color: 'error.light', display: 'block', mt: 0.5 }}>
              Failed to send
            </Typography>
          )}
        </Box>
      </Box>

      <Typography
        variant="caption"
        sx={{
          display: 'block',
          textAlign: isUser ? 'right' : 'left',
          color: 'text.disabled',
          fontSize: 11,
          mt: 0.25,
          mr: isUser ? 5 : 0,
          ml: isUser ? 0 : 5,
        }}
      >
        {formatTime(message.created_at)}
      </Typography>
    </Box>
  );
}
