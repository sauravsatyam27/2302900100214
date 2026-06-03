import React from 'react';
import { Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Toolbar, Divider, Typography, Box, Select, MenuItem, FormControl, InputLabel } from '@mui/material';
import { Dashboard as DashboardIcon, Star as StarIcon, Work as PlacementIcon, Assessment as ResultIcon, Event as EventIcon, ListAlt as AllIcon } from '@mui/icons-material';
import { useNotifications } from '../context/NotificationContext';

const DRAWER_WIDTH = 260;

export default function Sidebar({ mobileOpen, onMobileClose }) {
  const {
    filterType,
    changeFilterType,
    topNLimit,
    changeTopNLimit
  } = useNotifications();

  const handleFilterClick = (type) => {
    changeFilterType(type);
    if (onMobileClose) onMobileClose();
  };

  const handleTopNChange = (e) => {
    changeTopNLimit(e.target.value);
  };

  const drawerContent = (
    <Box sx={{ 
      height: '100%', 
      background: (theme) => theme.palette.background.paper, 
      borderRight: '1px solid',
      borderColor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.06)'
    }}>
      <Toolbar />
      <Box sx={{ p: 3 }}>
        <Typography 
          variant="subtitle2" 
          sx={{ 
            color: 'text.secondary', 
            textTransform: 'uppercase', 
            letterSpacing: '0.1em', 
            fontSize: '0.75rem',
            fontWeight: 700,
            mb: 2 
          }}
        >
          Overview
        </Typography>
        <List disablePadding>
          <ListItem disablePadding sx={{ mb: 1 }}>
            <ListItemButton 
              selected={filterType === 'all'} 
              onClick={() => handleFilterClick('all')}
              sx={{ 
                borderRadius: '8px',
                '&.Mui-selected': {
                  background: 'rgba(108, 92, 231, 0.15)',
                  color: '#6c5ce7',
                  '& .MuiListItemIcon-root': { color: '#6c5ce7' }
                }
              }}
            >
              <ListItemIcon sx={{ minWidth: 40, color: 'text.secondary' }}>
                <AllIcon />
              </ListItemIcon>
              <ListItemText primary="All Notifications" primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 600 }} />
            </ListItemButton>
          </ListItem>
        </List>
      </Box>

      <Divider sx={{ borderColor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.06)' }} />

      <Box sx={{ p: 3 }}>
        <Typography 
          variant="subtitle2" 
          sx={{ 
            color: 'text.secondary', 
            textTransform: 'uppercase', 
            letterSpacing: '0.1em', 
            fontSize: '0.75rem',
            fontWeight: 700,
            mb: 2 
          }}
        >
          Categories
        </Typography>
        <List disablePadding>
          {[
            { key: 'placement', label: 'Placements', icon: <PlacementIcon />, color: '#6c5ce7' },
            { key: 'result', label: 'Results', icon: <ResultIcon />, color: '#00cec9' },
            { key: 'event', label: 'Events', icon: <EventIcon />, color: '#fdcb6e' }
          ].map((item) => (
            <ListItem disablePadding key={item.key} sx={{ mb: 0.5 }}>
              <ListItemButton
                selected={filterType === item.key}
                onClick={() => handleFilterClick(item.key)}
                sx={{
                  borderRadius: '8px',
                  '&.Mui-selected': {
                    background: `rgba(${item.key === 'placement' ? '108, 92, 231' : item.key === 'result' ? '0, 206, 201' : '253, 203, 110'}, 0.15)`,
                    color: item.color,
                    '& .MuiListItemIcon-root': { color: item.color }
                  }
                }}
              >
                <ListItemIcon sx={{ minWidth: 40, color: 'text.secondary' }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText primary={item.label} primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 600 }} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Box>

      <Divider sx={{ borderColor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.06)' }} />

      <Box sx={{ p: 3 }}>
        <Typography 
          variant="subtitle2" 
          sx={{ 
            color: 'text.secondary', 
            textTransform: 'uppercase', 
            letterSpacing: '0.1em', 
            fontSize: '0.75rem',
            fontWeight: 700,
            mb: 2 
          }}
        >
          Priority Limits
        </Typography>
        <FormControl fullWidth size="small" variant="outlined" sx={{ mt: 1 }}>
          <InputLabel id="top-n-select-label" sx={{ color: 'text.secondary', fontSize: '0.85rem' }}>Top Priority Limit</InputLabel>
          <Select
            labelId="top-n-select-label"
            id="top-n-select"
            value={topNLimit}
            onChange={handleTopNChange}
            label="Top Priority Limit"
            sx={{
              borderRadius: '8px',
              backgroundColor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.02)',
              borderColor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)',
              '& .MuiSelect-select': {
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                fontSize: '0.85rem'
              }
            }}
          >
            <MenuItem value={10}>
              <StarIcon sx={{ fontSize: 16, color: '#fdcb6e' }} /> Top 10 Updates
            </MenuItem>
            <MenuItem value={15}>
              <StarIcon sx={{ fontSize: 16, color: '#fdcb6e' }} /> Top 15 Updates
            </MenuItem>
            <MenuItem value={20}>
              <StarIcon sx={{ fontSize: 16, color: '#fdcb6e' }} /> Top 20 Updates
            </MenuItem>
          </Select>
        </FormControl>
      </Box>
    </Box>
  );

  return (
    <Box
      component="nav"
      sx={{ width: { lg: DRAWER_WIDTH }, flexShrink: { lg: 0 } }}
      aria-label="mailbox folders"
    >
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onMobileClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', lg: 'none' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: DRAWER_WIDTH, borderRight: 'none' },
        }}
      >
        {drawerContent}
      </Drawer>

      <Drawer
        variant="permanent"
        sx={{
          display: { xs: 'none', lg: 'block' },
          '& .MuiDrawer-paper': { boxSizing: 'border-box', width: DRAWER_WIDTH, borderRight: 'none' },
        }}
        open
      >
        {drawerContent}
      </Drawer>
    </Box>
  );
}
export { DRAWER_WIDTH };
