import React from 'react';
import { Grid, Card, CardContent, Typography, Box } from '@mui/material';
import { Work as PlacementIcon, Assessment as ResultIcon, Event as EventIcon, MarkChatUnread as UnreadIcon } from '@mui/icons-material';
import { useNotifications } from '../context/NotificationContext';
import { NOTIFICATION_COLORS, NOTIFICATION_TYPES } from '../constants/notificationTypes';

export default function StatsCards() {
  const { notifications, readIds } = useNotifications();

  // Compute counts
  // Total unread on page/cache
  const totalUnread = notifications.filter(n => !readIds[n.id]).length;
  
  const getCountByType = (type) => {
    return notifications.filter(n => {
      const nType = (n.notification_type || n.type || '').trim().toLowerCase();
      return nType === type;
    }).length;
  };

  const placementCount = getCountByType(NOTIFICATION_TYPES.PLACEMENT);
  const resultCount = getCountByType(NOTIFICATION_TYPES.RESULT);
  const eventCount = getCountByType(NOTIFICATION_TYPES.EVENT);

  const cardData = [
    {
      title: 'Pending Notifications',
      value: totalUnread,
      icon: <UnreadIcon sx={{ fontSize: 32, color: '#ff7675' }} />,
      color: '#ff7675',
      borderColor: 'rgba(255, 118, 117, 0.2)'
    },
    {
      title: 'Placements',
      value: placementCount,
      icon: <PlacementIcon sx={{ fontSize: 32, color: NOTIFICATION_COLORS.placement }} />,
      color: NOTIFICATION_COLORS.placement,
      borderColor: 'rgba(108, 92, 231, 0.2)'
    },
    {
      title: 'Results Published',
      value: resultCount,
      icon: <ResultIcon sx={{ fontSize: 32, color: NOTIFICATION_COLORS.result }} />,
      color: NOTIFICATION_COLORS.result,
      borderColor: 'rgba(0, 206, 201, 0.2)'
    },
    {
      title: 'Events & News',
      value: eventCount,
      icon: <EventIcon sx={{ fontSize: 32, color: NOTIFICATION_COLORS.event }} />,
      color: NOTIFICATION_COLORS.event,
      borderColor: 'rgba(253, 203, 110, 0.2)'
    }
  ];

  return (
    <Grid container spacing={{ xs: 2, sm: 3 }} sx={{ mb: 4 }}>
      {cardData.map((card, index) => (
        <Grid item xs={12} sm={6} lg={3} key={index}>
          <Card
            className="cyber-glow animate-fade-in-up"
            sx={{
              background: (theme) => theme.palette.mode === 'dark' ? 'rgba(18, 20, 32, 0.7)' : 'rgba(255, 255, 255, 0.7)',
              backdropFilter: 'blur(12px)',
              borderRadius: '16px',
              border: '1px solid',
              borderColor: card.borderColor,
              animationDelay: `${index * 0.05}s`,
              transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
              '&:hover': {
                transform: 'translateY(-4px)',
                borderColor: card.color,
                boxShadow: `0 8px 24px -8px ${card.color}`
              }
            }}
          >
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                  <Typography variant="body2" color="text.secondary" fontWeight={600} gutterBottom>
                    {card.title}
                  </Typography>
                  <Typography variant="h4" fontWeight={800} sx={{ fontFamily: 'Outfit' }}>
                    {card.value}
                  </Typography>
                </Box>
                <Box 
                  sx={{ 
                    p: 1.5, 
                    borderRadius: '12px', 
                    background: (theme) => theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.02)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  {card.icon}
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
