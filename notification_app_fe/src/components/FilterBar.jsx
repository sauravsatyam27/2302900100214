import React from 'react';
import { Paper, Tabs, Tab, Box, Typography, Button } from '@mui/material';
import { Work as PlacementIcon, Assessment as ResultIcon, Event as EventIcon, ListAlt as AllIcon, DoneAll as ReadIcon } from '@mui/icons-material';
import { useNotifications } from '../context/NotificationContext';
import { NOTIFICATION_COLORS } from '../constants/notificationTypes';

export default function FilterBar() {
  const { filterType, changeFilterType, markAllAsRead, notifications } = useNotifications();

  const handleTabChange = (event, newValue) => {
    changeFilterType(newValue);
  };

  const getIndicatorColor = () => {
    switch (filterType) {
      case 'placement': return NOTIFICATION_COLORS.placement;
      case 'result': return NOTIFICATION_COLORS.result;
      case 'event': return NOTIFICATION_COLORS.event;
      default: return '#6c5ce7';
    }
  };

  return (
    <Paper
      elevation={0}
      sx={{
        p: 1.5,
        mb: 3,
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 2,
        borderRadius: '16px',
        background: (theme) => theme.palette.mode === 'dark' ? 'rgba(18, 20, 32, 0.5)' : 'rgba(255, 255, 255, 0.5)',
        backdropFilter: 'blur(12px)',
        border: '1px solid',
        borderColor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(108, 92, 231, 0.1)'
      }}
    >
      <Box sx={{ borderBottom: 0, width: { xs: '100%', sm: 'auto' } }}>
        <Tabs
          value={filterType}
          onChange={handleTabChange}
          aria-label="notification filter tabs"
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            minHeight: '40px',
            width: '100%',
            '& .MuiTabs-indicator': {
              backgroundColor: getIndicatorColor(),
              height: '3px',
              borderRadius: '2px'
            },
            '& .MuiTab-root': {
              minHeight: '40px',
              padding: '6px 16px',
              borderRadius: '8px',
              fontSize: '0.85rem',
              fontWeight: 600,
              textTransform: 'capitalize',
              color: 'text.secondary',
              transition: 'all 0.2s',
              '&.Mui-selected': {
                color: getIndicatorColor()
              },
              '&:hover': {
                color: 'text.primary',
                background: (theme) => theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.02)'
              }
            }
          }}
        >
          <Tab 
            value="all" 
            label={
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <AllIcon sx={{ fontSize: 16 }} /> All
              </Box>
            } 
          />
          <Tab 
            value="placement" 
            label={
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <PlacementIcon sx={{ fontSize: 16 }} /> Placements
              </Box>
            } 
          />
          <Tab 
            value="result" 
            label={
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <ResultIcon sx={{ fontSize: 16 }} /> Results
              </Box>
            } 
          />
          <Tab 
            value="event" 
            label={
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <EventIcon sx={{ fontSize: 16 }} /> Events
              </Box>
            } 
          />
        </Tabs>
      </Box>

      {notifications.length > 0 && (
        <Button
          variant="outlined"
          color="secondary"
          size="small"
          startIcon={<ReadIcon />}
          onClick={markAllAsRead}
          sx={{
            borderRadius: '8px',
            textTransform: 'none',
            fontSize: '0.8rem',
            fontWeight: 600,
            width: { xs: '100%', sm: 'auto' },
            borderColor: (theme) => theme.palette.mode === 'dark' ? 'rgba(108, 92, 231, 0.3)' : 'rgba(108, 92, 231, 0.4)',
            color: 'text.secondary',
            '&:hover': {
              borderColor: '#6c5ce7',
              backgroundColor: (theme) => theme.palette.mode === 'dark' ? 'rgba(108, 92, 231, 0.08)' : 'rgba(108, 92, 231, 0.04)',
              color: '#6c5ce7'
            }
          }}
        >
          Mark Page as Read
        </Button>
      )}
    </Paper>

  );
}
