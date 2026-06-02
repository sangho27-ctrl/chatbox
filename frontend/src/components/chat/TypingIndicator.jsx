import { Box, Avatar, Typography } from '@mui/material';
import SmartToyIcon from '@mui/icons-material/SmartToy';

export default function TypingIndicator() {
  return (
    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1, px: 2, py: 0.5 }}>
      <Avatar
        sx={{
          width: 30,
          height: 30,
          bgcolor: 'secondary.main',
          flexShrink: 0,
        }}
      >
        <SmartToyIcon sx={{ fontSize: 18 }} />
      </Avatar>

      <Box
        sx={{
          bgcolor: 'grey.100',
          borderRadius: 2,
          borderBottomLeftRadius: 4,
          px: 2,
          py: 1.5,
          display: 'flex',
          alignItems: 'center',
          gap: 0.5,
        }}
      >
        <Box
          className="typing-dot"
          sx={{
            width: 7,
            height: 7,
            borderRadius: '50%',
            bgcolor: 'grey.400',
            animation: 'typingBounce 1.4s ease-in-out infinite',
          }}
        />
        <Box
          className="typing-dot"
          sx={{
            width: 7,
            height: 7,
            borderRadius: '50%',
            bgcolor: 'grey.400',
            animation: 'typingBounce 1.4s ease-in-out infinite',
            animationDelay: '0.2s',
          }}
        />
        <Box
          className="typing-dot"
          sx={{
            width: 7,
            height: 7,
            borderRadius: '50%',
            bgcolor: 'grey.400',
            animation: 'typingBounce 1.4s ease-in-out infinite',
            animationDelay: '0.4s',
          }}
        />
      </Box>
    </Box>
  );
}
