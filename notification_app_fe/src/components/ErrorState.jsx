import React from 'react';
import { Paper, Box, Typography, Button } from '@mui/material';
import { ErrorOutline as ErrorIcon, WifiOff as WifiOffIcon, LockOutlined as LockIcon } from '@mui/icons-material';

export default function ErrorState({ error, onRetry }) {
  const isUnauthorized = error && (error.toLowerCase().includes('401') || error.toLowerCase().includes('unauthorized') || error.toLowerCase().includes('403') || error.toLowerCase().includes('forbidden'));
  const isNetwork = error && (error.toLowerCase().includes('network') || error.toLowerCase().includes('timeout') || error.toLowerCase().includes('conn'));

  const getErrorDetails = () => {
    if (isUnauthorized) {
      return {
        title: 'Authentication Required',
        description: 'The notification service endpoints are protected. Please verify that your VITE_NOTIFICATION_API_TOKEN environment token is correctly populated inside your .env configuration file.',
        icon: <LockIcon sx={{ fontSize: 54, color: '#ff7675' }} />
      };
    }

    if (isNetwork) {
      return {
        title: 'Network Connection Lost',
        description: 'Unable to establish a connection with the evaluation service. Please check your internet connection or verify the VITE_NOTIFICATION_API_URL address.',
        icon: <WifiOffIcon sx={{ fontSize: 54, color: '#fdcb6e' }} />
      };
    }

    return {
      title: 'Service Error',
      description: error || 'An unexpected exception occurred while retrieving notifications. Please try again.',
      icon: <ErrorIcon sx={{ fontSize: 54, color: '#ff7675' }} />
    };
  };

  const details = getErrorDetails();

  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 2.5, sm: 4, md: 5 },
        textAlign: 'center',
        background: (theme) => theme.palette.mode === 'dark' ? 'rgba(18, 20, 32, 0.4)' : 'rgba(255, 255, 255, 0.4)',
        backdropFilter: 'blur(12px)',
        borderRadius: '16px',
        border: '1px solid',
        borderColor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255, 118, 117, 0.15)' : 'rgba(255, 118, 117, 0.25)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 2
      }}
    >
      <Box sx={{ p: 1.5, borderRadius: '50%', background: (theme) => theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.02)', mb: 1 }}>
        {details.icon}
      </Box>

      <Typography variant="h5" fontWeight={700} sx={{ fontFamily: 'Outfit', color: 'text.primary', fontSize: { xs: '1.25rem', sm: '1.5rem' } }}>
        {details.title}
      </Typography>

      <Typography variant="body2" sx={{ color: 'text.secondary', maxWidth: 460, mb: 1, lineHeight: 1.6, px: { xs: 1, sm: 0 } }}>
        {details.description}
      </Typography>

      <Button
        variant="contained"
        color="primary"
        onClick={onRetry}
        sx={{
          borderRadius: '8px',
          textTransform: 'none',
          fontWeight: 600,
          background: 'linear-gradient(135deg, #6c5ce7 0%, #4834d4 100%)',
          px: 3,
          '&:hover': {
            background: 'linear-gradient(135deg, #8172ff 0%, #5f4ce6 100%)'
          }
        }}
      >
        Re-attempt Connection
      </Button>
    </Paper>
  );
}
