import React from 'react';
import { Paper, Box, Typography, Stack, Button } from '@mui/material';
import { InfoOutlined as InfoIcon, SentimentSatisfiedAlt as SatisfiedIcon, Refresh as RefreshIcon } from '@mui/icons-material';
import { useNotifications } from '../context/NotificationContext';
import NotificationCard from './NotificationCard';
import LoadingSkeleton from './LoadingSkeleton';

export default function NotificationList() {
  const {
    notifications,
    isLoading,
    filterType,
    refreshManual
  } = useNotifications();

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: '24px',
        background: (theme) => theme.palette.mode === 'dark' ? 'rgba(18, 20, 32, 0.4)' : 'rgba(255, 255, 255, 0.4)',
        backdropFilter: 'blur(16px)',
        border: '1px solid',
        borderColor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.04)',
        flexGrow: 1
      }}
    >
      <Box sx={{ mb: 3 }}>
        <Typography variant="h6" fontWeight={700} sx={{ fontFamily: 'Outfit', color: 'text.primary' }}>
          All Updates Feed
        </Typography>
        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
          Showing updates matching active filter category: <span style={{ textTransform: 'capitalize', fontWeight: 600 }}>{filterType}</span>
        </Typography>
      </Box>

      {/* Main content area */}
      <Box sx={{ minHeight: '300px' }}>
        {isLoading ? (
          <LoadingSkeleton count={4} />
        ) : notifications.length === 0 ? (
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              py: 12,
              textAlign: 'center',
              gap: 2
            }}
          >
            <Box sx={{ p: 2, borderRadius: '50%', background: (theme) => theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.01)' : 'rgba(0,0,0,0.02)' }}>
              <SatisfiedIcon sx={{ fontSize: 48, color: 'text.secondary', opacity: 0.8 }} />
            </Box>
            <Box>
              <Typography variant="h6" fontWeight={700} sx={{ fontFamily: 'Outfit', color: 'text.primary' }}>
                All Caught Up!
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary', maxWidth: 300, mt: 0.5, mx: 'auto', lineHeight: 1.5 }}>
                There are no notifications matching your current criteria in this category.
              </Typography>
            </Box>
            <Button
              variant="outlined"
              size="small"
              startIcon={<RefreshIcon />}
              onClick={() => refreshManual()}
              sx={{
                borderRadius: '8px',
                textTransform: 'none',
                borderColor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)',
                color: 'text.secondary',
                mt: 1,
                '&:hover': {
                  borderColor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.2)' : 'rgba(0,0,0,0.2)',
                  color: 'text.primary'
                }
              }}
            >
              Check Again
            </Button>
          </Box>
        ) : (
          <Stack spacing={2}>
            {notifications.map((item) => (
              <NotificationCard 
                key={item.id} 
                notification={item} 
                showPriorityScore={false} 
              />
            ))}
          </Stack>
        )}
      </Box>
    </Paper>
  );
}
