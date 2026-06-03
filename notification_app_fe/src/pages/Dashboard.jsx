import React, { useState } from 'react';
import { Box, Container, Grid, Toolbar, Typography, Snackbar, Alert } from '@mui/material';
import Header from '../components/Header';
import Sidebar, { DRAWER_WIDTH } from '../components/Sidebar';
import StatsCards from '../components/StatsCards';
import FilterBar from '../components/FilterBar';
import NotificationList from '../components/NotificationList';
import PriorityNotifications from '../components/PriorityNotifications';
import PaginationBar from '../components/PaginationBar';
import ErrorState from '../components/ErrorState';
import { useNotifications } from '../context/NotificationContext';

export default function Dashboard() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { error, refreshManual, notifications } = useNotifications();

  const handleMobileToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleMobileClose = () => {
    setMobileOpen(false);
  };

  const handleRetry = () => {
    refreshManual();
  };

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', background: 'transparent' }}>
      <Header onMobileNavToggle={handleMobileToggle} />
      <Sidebar mobileOpen={mobileOpen} onMobileClose={handleMobileClose} />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 1.5, sm: 2, md: 3, lg: 4 },
          width: { lg: `calc(100% - ${DRAWER_WIDTH}px)` },
          transition: 'all 0.3s'
        }}
      >
        <Toolbar />

        <Container maxWidth="xl" sx={{ p: '0 !important' }}>
          <Box sx={{ mb: 4, mt: 1 }}>
            <Typography 
              variant="h4" 
              fontWeight={900} 
              sx={{ 
                fontFamily: 'Outfit',
                letterSpacing: '-0.03em',
                mb: 1,
                fontSize: { xs: '1.75rem', sm: '2.125rem', md: '2.5rem' }
              }}
            >
              Dashboard Overview
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500 }}>
              Welcome back. Receive real-time academic announcements, event deadlines, and campus placement details.
            </Typography>
          </Box>

          {error && notifications.length === 0 ? (
            <ErrorState error={error} onRetry={handleRetry} />
          ) : (
            <>
              {/* Statistics Grid */}
              <StatsCards />

              {/* Filtering Controls */}
              <FilterBar />

              {/* Two Column Grid layout */}
              <Grid container spacing={4}>
                {/* Left Column - All Notifications (Paginated) */}
                <Grid item xs={12} md={7} lg={8} sx={{ display: 'flex', flexDirection: 'column' }}>
                  <NotificationList />
                  {notifications.length > 0 && <PaginationBar />}
                </Grid>

                {/* Right Column - High Priority Notifications */}
                <Grid item xs={12} md={5} lg={4}>
                  <PriorityNotifications />
                </Grid>
              </Grid>
            </>
          )}
        </Container>
      </Box>

      {/* Error alert toast if data load fails in background */}
      <Snackbar 
        open={!!error && notifications.length > 0} 
        autoHideDuration={6000} 
        onClose={handleRetry}
      >
        <Alert severity="error" variant="filled" sx={{ width: '100%' }}>
          Failed to fetch background updates: {error}
        </Alert>
      </Snackbar>
    </Box>
  );
}
