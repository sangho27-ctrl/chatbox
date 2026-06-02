import { IconButton, Typography, Avatar, Box } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import DeleteSweepIcon from '@mui/icons-material/DeleteSweep';
import SmartToyIcon from '@mui/icons-material/SmartToy';

export default function ChatHeader({ onClose, onClear, messageCount }) {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        px: 2,
        py: 1.5,
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        borderTopLeftRadius: 12,
        borderTopRightRadius: 12,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Avatar
          sx={{
            bgcolor: 'rgba(255,255,255,0.2)',
            width: 36,
            height: 36,
          }}
        >
          <SmartToyIcon sx={{ fontSize: 20 }} />
        </Avatar>
        <Box>
          <Typography variant="subtitle2" sx={{ fontWeight: 600, lineHeight: 1.2 }}>
            Support Chat
          </Typography>
          <Typography variant="caption" sx={{ opacity: 0.85, fontSize: 11 }}>
            {messageCount > 0 ? `${messageCount} messages` : 'We typically reply in minutes'}
          </Typography>
        </Box>
      </Box>

      <Box sx={{ display: 'flex', gap: 0.5 }}>
        {messageCount > 0 && (
          <IconButton
            size="small"
            onClick={onClear}
            sx={{ color: 'rgba(255,255,255,0.8)', '&:hover': { color: '#fff', bgcolor: 'rgba(255,255,255,0.1)' } }}
          >
            <DeleteSweepIcon fontSize="small" />
          </IconButton>
        )}
        <IconButton
          size="small"
          onClick={onClose}
          sx={{ color: 'rgba(255,255,255,0.8)', '&:hover': { color: '#fff', bgcolor: 'rgba(255,255,255,0.1)' } }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </Box>
    </Box>
  );
}
