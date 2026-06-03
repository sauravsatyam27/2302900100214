import React from 'react';
import { Paper, Box, Typography, Select, MenuItem, FormControl, InputLabel, Stack } from '@mui/material';
import { Star as StarIcon, InfoOutlined as InfoIcon } from '@mui/icons-material';
import { useNotifications } from '../context/NotificationContext';
import NotificationCard from './NotificationCard';
import LoadingSkeleton from './LoadingSkeleton';

export default function PriorityNotifications() {
  const {
    priorityNotifications,
    topNLimit,
    changeTopNLimit,
    isLoading
  } = useNotifications();

  const handleTopNChange = (e) => {
    changeTopNLimit(Number(e.target.value));
  };

  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: '24px',
        background: (theme) => theme.palette.mode === 'dark' 
          ? 'linear-gradient(180deg, rgba(30, 27, 54, 0.4) 0%, rgba(18, 20, 32, 0.4) 100%)' 
          : 'linear-gradient(180deg, rgba(235, 230, 255, 0.3) 0%, rgba(245, 247, 250, 0.5) 100%)',
        backdropFilter: 'blur(16px)',
        border: '1px solid',
        borderColor: (theme) => theme.palette.mode === 'dark' ? 'rgba(108, 92, 231, 0.15)' : 'rgba(108, 92, 231, 0.25)',
        height: '100%',
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <StarIcon sx={{ color: '#fdcb6e' }} />
          <Typography variant="h6" fontWeight={700} sx={{ fontFamily: 'Outfit' }}>
            Priority Updates
          </Typography>
        </Box>

        <FormControl size="small" variant="outlined" sx={{ minWidth: 110 }}>
          <Select
            value={topNLimit}
            onChange={handleTopNChange}
            disabled={isLoading}
            sx={{
              height: 32,
              borderRadius: '8px',
              backgroundColor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.02)' : 'rgba(0, 0, 0, 0.02)',
              fontSize: '0.75rem',
              '& .MuiSelect-select': {
                paddingTop: '6px',
                paddingBottom: '6px',
                display: 'flex',
                alignItems: 'center',
                gap: 0.5
              }
            }}
          >
            <MenuItem value={10}>Top 10</MenuItem>
            <MenuItem value={15}>Top 15</MenuItem>
            <MenuItem value={20}>Top 20</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {/* Main List */}
      <Box sx={{ flexGrow: 1, overflowY: 'auto', pr: 0.5, maxHeight: { md: 'calc(100vh - 280px)', xs: '500px' } }}>
        {isLoading ? (
          <LoadingSkeleton count={3} />
        ) : priorityNotifications.length === 0 ? (
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              py: 8,
              textAlign: 'center',
              gap: 1.5,
              opacity: 0.7
            }}
          >
            <InfoIcon sx={{ fontSize: 40, color: 'text.secondary' }} />
            <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 600 }}>
              No Unread Priority Notifications
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', maxWidth: 200 }}>
              All high-priority Placement and Result updates have been read.
            </Typography>
          </Box>
        ) : (
          <Stack spacing={2}>
            {priorityNotifications.map((item) => (
              <NotificationCard 
                key={item.id} 
                notification={item} 
                showPriorityScore={true} 
                isPrioritySection={true}
              />
            ))}
          </Stack>
        )}
      </Box>
    </Paper>
  );
}
