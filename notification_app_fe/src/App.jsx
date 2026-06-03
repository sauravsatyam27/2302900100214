import React, { useMemo } from 'react';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import { NotificationProvider, useNotifications } from './context/NotificationContext';
import Dashboard from './pages/Dashboard';

// Define theme constructor that returns dynamic configuration based on mode
const getCustomTheme = (mode) => {
  const isDark = mode === 'dark';
  return createTheme({
    breakpoints: {
      values: {
        xs: 0,
        sm: 576,
        md: 768,
        lg: 1024,
        xl: 1440
      }
    },
    palette: {
      mode,
      primary: {
        main: '#6c5ce7',
        light: '#8172ff',
        dark: '#4834d4'
      },
      secondary: {
        main: '#00cec9',
        light: '#81ecec',
        dark: '#00a8ff'
      },
      background: {
        default: isDark ? '#0a0b10' : '#f8f9fc',
        paper: isDark ? '#12131c' : '#ffffff'
      },
      text: {
        primary: isDark ? '#f5f6fa' : '#2d3436',
        secondary: isDark ? '#a0a5c0' : '#636e72'
      },
      success: {
        main: '#2ecc71'
      },
      warning: {
        main: '#fdcb6e'
      },
      error: {
        main: '#ff7675'
      },
      divider: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)'
    },
    typography: {
      fontFamily: '"Inter", "Helvetica", "Arial", sans-serif',
      h1: { fontFamily: '"Outfit", sans-serif' },
      h2: { fontFamily: '"Outfit", sans-serif' },
      h3: { fontFamily: '"Outfit", sans-serif' },
      h4: { fontFamily: '"Outfit", sans-serif' },
      h5: { fontFamily: '"Outfit", sans-serif' },
      h6: { fontFamily: '"Outfit", sans-serif' },
      button: {
        fontFamily: '"Inter", sans-serif',
        fontWeight: 600,
        textTransform: 'none'
      }
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            background: isDark 
              ? 'linear-gradient(135deg, #0a0b10 0%, #12131c 50%, #0d0e15 100%)'
              : 'linear-gradient(135deg, #f8f9fc 0%, #eef2f7 50%, #e4e9f2 100%)',
            backgroundAttachment: 'fixed',
            minHeight: '100vh',
            transition: 'background 0.3s ease, color 0.3s ease'
          }
        }
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: '8px',
            padding: '6px 16px',
            fontWeight: 600
          }
        }
      },
      MuiCard: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
            backgroundColor: isDark ? 'rgba(18, 20, 32, 0.7)' : 'rgba(255, 255, 255, 0.7)',
            backdropFilter: 'blur(16px)',
            border: isDark ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid rgba(108, 92, 231, 0.1)',
            borderRadius: '12px',
            boxShadow: isDark 
              ? '0 4px 30px rgba(0, 0, 0, 0.2)' 
              : '0 4px 30px rgba(108, 92, 231, 0.04)',
            transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
          }
        }
      },
      MuiDrawer: {
        styleOverrides: {
          paper: {
            backgroundImage: 'none',
            backgroundColor: isDark ? '#12131c' : '#ffffff',
            borderRight: isDark ? '1px solid rgba(255, 255, 255, 0.08)' : '1px solid rgba(0, 0, 0, 0.06)'
          }
        }
      }
    }
  });
};


function AppContent() {
  const { themeMode } = useNotifications();
  const theme = useMemo(() => getCustomTheme(themeMode), [themeMode]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Dashboard />
    </ThemeProvider>
  );
}

export default function App() {
  return (
    <NotificationProvider>
      <AppContent />
    </NotificationProvider>
  );
}
