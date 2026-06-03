import React from 'react';
import { Card, CardContent, Typography, Box, Chip, Button, IconButton, Tooltip } from '@mui/material';
import { Work as PlacementIcon, Assessment as ResultIcon, Event as EventIcon, Done as DoneIcon, Star as StarIcon } from '@mui/icons-material';
import { useNotifications } from '../context/NotificationContext';
import { formatAbsoluteDate, formatRelativeTime } from '../utils/dateFormatter';
import { NOTIFICATION_COLORS, NOTIFICATION_TYPES } from '../constants/notificationTypes';

export default function NotificationCard({ notification, showPriorityScore = false, isPrioritySection = false }) {
  const { readIds, markAsRead } = useNotifications();
  const isRead = !!readIds[notification.id];

  const getTypeDetails = (type = '') => {
    const cleanType = type.trim().toLowerCase();
    switch (cleanType) {
      case NOTIFICATION_TYPES.PLACEMENT:
        return {
          label: 'Placement',
          icon: <PlacementIcon sx={{ fontSize: 14 }} />,
          color: NOTIFICATION_COLORS.placement
        };
      case NOTIFICATION_TYPES.RESULT:
        return {
          label: 'Result',
          icon: <ResultIcon sx={{ fontSize: 14 }} />,
          color: NOTIFICATION_COLORS.result
        };
      case NOTIFICATION_TYPES.EVENT:
      default:
        return {
          label: 'Event',
          icon: <EventIcon sx={{ fontSize: 14 }} />,
          color: NOTIFICATION_COLORS.event
        };
    }
  };

  const typeDetails = getTypeDetails(notification.notification_type || notification.type);
  const timeAbsolute = formatAbsoluteDate(notification.created_at || notification.timestamp || notification.date);
  const timeRelative = formatRelativeTime(notification.created_at || notification.timestamp || notification.date);

  const handleMarkRead = () => {
    markAsRead(notification.id);
  };

  return (
    <Card
      className="animate-fade-in-up"
      sx={(theme) => {
        const isDark = theme.palette.mode === 'dark';
        return {
          position: 'relative',
          background: isRead 
            ? (isDark ? 'rgba(18, 20, 32, 0.4)' : 'rgba(240, 242, 245, 0.4)')
            : (isDark 
                ? 'linear-gradient(135deg, rgba(26, 29, 47, 0.8) 0%, rgba(18, 20, 32, 0.8) 100%)'
                : 'linear-gradient(135deg, rgba(255, 255, 255, 0.9) 0%, rgba(245, 247, 250, 0.9) 100%)'),
          backdropFilter: 'blur(12px)',
          borderRadius: '16px',
          border: '1px solid',
          borderColor: isRead 
            ? (isDark ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.06)')
            : `rgba(${typeDetails.color === NOTIFICATION_COLORS.placement ? '108, 92, 231' : typeDetails.color === NOTIFICATION_COLORS.result ? '0, 206, 201' : '253, 203, 110'}, 0.25)`,
          boxShadow: isRead 
            ? 'none' 
            : (isDark ? `0 4px 12px -6px rgba(0,0,0,0.5)` : `0 4px 12px -6px rgba(108,92,231,0.15)`),
          transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
          opacity: isRead ? 0.75 : 1,
          '&:hover': {
            transform: 'translateY(-2px)',
            borderColor: isRead ? (isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.12)') : typeDetails.color,
            boxShadow: isRead ? (isDark ? '0 4px 12px rgba(0,0,0,0.3)' : '0 4px 12px rgba(0,0,0,0.06)') : `0 6px 18px -6px ${typeDetails.color}`
          }
        };
      }}
    >
      {/* Unread highlight bar on left */}
      {!isRead && (
        <Box 
          sx={{ 
            position: 'absolute', 
            left: 0, 
            top: 0, 
            bottom: 0, 
            width: '4px', 
            backgroundColor: typeDetails.color,
            borderRadius: '16px 0 0 16px'
          }} 
        />
      )}

      <CardContent sx={{ p: '20px !important' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1.5, mb: 1.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
            <Chip 
              icon={typeDetails.icon}
              label={typeDetails.label}
              size="small"
              sx={(theme) => ({
                fontSize: '0.75rem',
                fontWeight: 700,
                color: theme.palette.mode === 'dark' ? '#fff' : typeDetails.color,
                backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.02)',
                border: `1px solid ${typeDetails.color}`,
                '& .MuiChip-icon': { color: theme.palette.mode === 'dark' ? '#fff' : typeDetails.color }
              })}
            />

            {!isRead && (
              <Chip 
                label="New" 
                size="small"
                sx={{
                  height: 20,
                  fontSize: '0.65rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  backgroundColor: '#ff7675',
                  color: '#fff',
                  border: 'none',
                  animation: 'badgePulse 2s infinite'
                }}
              />
            )}

            {showPriorityScore && notification.priorityScore && (
              <Chip
                icon={<StarIcon sx={{ fontSize: 10, color: '#fdcb6e !important' }} />}
                label={`Score: ${Math.round(notification.priorityScore)}`}
                size="small"
                sx={(theme) => ({
                  height: 20,
                  fontSize: '0.65rem',
                  fontWeight: 600,
                  backgroundColor: theme.palette.mode === 'dark' ? 'rgba(253, 203, 110, 0.08)' : 'rgba(253, 203, 110, 0.15)',
                  borderColor: 'rgba(253, 203, 110, 0.3)',
                  borderStyle: 'solid',
                  borderWidth: 1,
                  color: theme.palette.mode === 'dark' ? '#fdcb6e' : '#d68f00'
                })}
              />
            )}
          </Box>

          <Typography variant="caption" sx={{ color: 'text.secondary', whiteSpace: 'nowrap', fontSize: '0.75rem', fontWeight: 500 }}>
            {timeRelative}
          </Typography>
        </Box>

        <Typography variant="body1" sx={{ color: 'text.primary', fontWeight: isRead ? 400 : 500, fontSize: '0.92rem', mb: 2, pr: 2 }}>
          {notification.message}
        </Typography>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.75rem' }}>
            {timeAbsolute}
          </Typography>

          {!isRead && (
            <Button
              variant="text"
              color="primary"
              size="small"
              startIcon={<DoneIcon />}
              onClick={handleMarkRead}
              sx={{
                textTransform: 'none',
                fontWeight: 600,
                fontSize: '0.8rem',
                p: '2px 8px',
                borderRadius: '6px',
                color: typeDetails.color,
                '&:hover': {
                  backgroundColor: `rgba(${typeDetails.color === NOTIFICATION_COLORS.placement ? '108, 92, 231' : typeDetails.color === NOTIFICATION_COLORS.result ? '0, 206, 201' : '253, 203, 110'}, 0.08)`
                }
              }}
            >
              Mark Read
            </Button>
          )}
        </Box>
      </CardContent>
    </Card>
  );
}
