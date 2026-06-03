import React from 'react';
import { Paper, Box, Button, Typography, Select, MenuItem, FormControl, InputLabel } from '@mui/material';
import { NavigateBefore as PrevIcon, NavigateNext as NextIcon } from '@mui/icons-material';
import { useNotifications } from '../context/NotificationContext';

export default function PaginationBar() {
  const {
    totalItems,
    currentPage,
    limit,
    changePage,
    changeLimit,
    isLoading
  } = useNotifications();

  const totalPages = Math.max(1, Math.ceil(totalItems / limit));
  const hasPrev = currentPage > 1;
  // If totalItems is not returned accurately, we can check if current page items is less than limit,
  // but since we have totalItems, we can check currentPage < totalPages.
  const hasNext = currentPage < totalPages;

  const handlePrev = () => {
    if (hasPrev && !isLoading) {
      changePage(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (hasNext && !isLoading) {
      changePage(currentPage + 1);
    }
  };

  const handleLimitChange = (e) => {
    changeLimit(e.target.value);
  };

  const startIdx = (currentPage - 1) * limit + 1;
  const endIdx = Math.min(currentPage * limit, totalItems);

  return (
    <Paper
      elevation={0}
      sx={{
        p: 2,
        mt: 3,
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 2,
        borderRadius: '16px',
        background: (theme) => theme.palette.mode === 'dark' ? 'rgba(18, 20, 32, 0.4)' : 'rgba(255, 255, 255, 0.4)',
        backdropFilter: 'blur(12px)',
        border: '1px solid',
        borderColor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.04)'
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: { xs: 'center', sm: 'flex-start' }, width: { xs: '100%', sm: 'auto' }, gap: 1, flexWrap: 'wrap' }}>
        <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500 }}>
          Records per page:
        </Typography>
        <FormControl size="small" variant="outlined">
          <Select
            value={limit}
            onChange={handleLimitChange}
            disabled={isLoading}
            sx={{
              height: 32,
              borderRadius: '8px',
              backgroundColor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.02)',
              fontSize: '0.75rem',
              '& .MuiSelect-select': {
                paddingTop: '6px',
                paddingBottom: '6px'
              }
            }}
          >
            <MenuItem value={5}>5</MenuItem>
            <MenuItem value={10}>10</MenuItem>
            <MenuItem value={15}>15</MenuItem>
            <MenuItem value={20}>20</MenuItem>
          </Select>
        </FormControl>
        {totalItems > 0 && (
          <Typography variant="caption" sx={{ color: 'text.secondary', ml: 1, fontWeight: 500 }}>
            Showing {startIdx}-{endIdx} of {totalItems}
          </Typography>
        )}
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: { xs: 'center', sm: 'flex-end' }, width: { xs: '100%', sm: 'auto' }, gap: 2 }}>
        <Button
          variant="outlined"
          size="small"
          startIcon={<PrevIcon />}
          onClick={handlePrev}
          disabled={!hasPrev || isLoading}
          sx={{
            borderRadius: '8px',
            textTransform: 'none',
            fontSize: '0.8rem',
            fontWeight: 600,
            borderColor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)',
            color: 'text.primary',
            '&:hover': {
              borderColor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.2)',
              backgroundColor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.02)'
            },
            '&:disabled': {
              borderColor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.02)',
              color: 'text.disabled'
            }
          }}
        >
          Previous
        </Button>

        <Typography variant="body2" fontWeight={600} sx={{ color: 'text.primary', fontSize: '0.85rem' }}>
          Page {currentPage} of {totalPages}
        </Typography>

        <Button
          variant="outlined"
          size="small"
          endIcon={<NextIcon />}
          onClick={handleNext}
          disabled={!hasNext || isLoading}
          sx={{
            borderRadius: '8px',
            textTransform: 'none',
            fontSize: '0.8rem',
            fontWeight: 600,
            borderColor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)',
            color: 'text.primary',
            '&:hover': {
              borderColor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.2)' : 'rgba(0, 0, 0, 0.2)',
              backgroundColor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.02)'
            },
            '&:disabled': {
              borderColor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.02)' : 'rgba(0, 0, 0, 0.02)',
              color: 'text.disabled'
            }
          }}
        >
          Next
        </Button>
      </Box>
    </Paper>
  );
}
