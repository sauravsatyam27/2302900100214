import React from 'react';
import { AppBar, Toolbar, Typography, IconButton, Badge, Switch, FormControlLabel, Box, Tooltip, Chip } from '@mui/material';
import { Menu as MenuIcon, Notifications as NotificationsIcon, Refresh as RefreshIcon, Sync as SyncIcon, SyncDisabled as SyncDisabledIcon, LightMode as LightModeIcon, DarkMode as DarkModeIcon } from '@mui/icons-material';
import { useNotifications } from '../context/NotificationContext';

export default function Header({ onMobileNavToggle }) {
  const {
    notifications,
    readIds,
    autoRefreshEnabled,
    setAutoRefreshEnabled,
    lastRefreshedAt,
    refreshManual,
    isRefreshing,
    themeMode,
    toggleTheme
  } = useNotifications();

  // Calculate unread count from current visible and priority items
  // Or global count if we track total. For immediate feedback, calculate based on the current page & cache
  const unreadCount = notifications.filter(n => !readIds[n.id]).length;

  const handleRefreshClick = () => {
    refreshManual();
  };

  const handleToggleRefresh = (e) => {
    setAutoRefreshEnabled(e.target.checked);
  };

  const formatLastRefreshed = () => {
    if (!lastRefreshedAt) return 'Never';
    return lastRefreshedAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  return (
    <AppBar 
      position="fixed" 
      sx={{ 
        zIndex: (theme) => theme.zIndex.drawer + 1,
        background: (theme) => theme.palette.mode === 'dark' ? 'rgba(18, 20, 32, 0.7)' : 'rgba(255, 255, 255, 0.7)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid',
        borderColor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(108, 92, 231, 0.1)',
        boxShadow: 'none',
        color: 'text.primary'
      }}
    >
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={onMobileNavToggle}
            sx={{ mr: 2, display: { lg: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography 
            variant="h6" 
            noWrap 
            component="div"
            sx={{ 
              fontWeight: 800, 
              fontFamily: 'Outfit',
              background: 'linear-gradient(90deg, #6c5ce7, #00cec9)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '-0.02em',
              display: 'flex',
              alignItems: 'center',
              gap: 1,
              fontSize: { xs: '1.05rem', sm: '1.25rem' }
            }}
          >
            <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>🔔 AffordMed Campus Hub</Box>
            <Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>🔔 Campus Hub</Box>
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.5, sm: 2 } }}>
          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1 }}>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              Refreshed: {formatLastRefreshed()}
            </Typography>
            <Tooltip title="Force Refresh">
              <IconButton 
                size="small" 
                color="primary" 
                onClick={handleRefreshClick}
                disabled={isRefreshing}
                sx={{ 
                  animation: isRefreshing ? 'spin 1s linear infinite' : 'none',
                  '@keyframes spin': {
                    '0%': { transform: 'rotate(0deg)' },
                    '100%': { transform: 'rotate(360deg)' }
                  }
                }}
              >
                <RefreshIcon size="small" />
              </IconButton>
            </Tooltip>
          </Box>

          <FormControlLabel
            control={
              <Switch
                size="small"
                checked={autoRefreshEnabled}
                onChange={handleToggleRefresh}
                color="secondary"
              />
            }
            label={
              <Box sx={{ display: { xs: 'none', sm: 'flex' }, alignItems: 'center', gap: 0.5 }}>
                {autoRefreshEnabled ? (
                  <Chip 
                    label="Auto Sync" 
                    size="small" 
                    icon={<SyncIcon sx={{ fontSize: 14 }} />}
                    color="success" 
                    variant="outlined" 
                    sx={{ height: 20, fontSize: '0.7rem', borderColor: 'rgba(46, 204, 113, 0.4)', color: '#2ecc71' }}
                  />
                ) : (
                  <Chip 
                    label="Paused" 
                    size="small" 
                    icon={<SyncDisabledIcon sx={{ fontSize: 14 }} />}
                    color="default" 
                    variant="outlined" 
                    sx={{ 
                      height: 20, 
                      fontSize: '0.7rem', 
                      borderColor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.15)',
                      color: 'text.secondary'
                    }}
                  />
                )}
              </Box>
            }
            sx={{ margin: 0, '& .MuiFormControlLabel-label': { fontSize: '0.8rem' } }}
          />

          <Tooltip title={themeMode === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}>
            <IconButton color="inherit" onClick={toggleTheme} size="small">
              {themeMode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>
          </Tooltip>

          <Tooltip title={`${unreadCount} unread on current page`}>
            <IconButton color="inherit" size="small">
              <Badge badgeContent={unreadCount} color="error">
                <NotificationsIcon />
              </Badge>
            </IconButton>
          </Tooltip>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
