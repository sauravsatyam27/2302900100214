import React from 'react';
import { Card, CardContent, Skeleton, Box, Stack } from '@mui/material';

export default function LoadingSkeleton({ count = 3 }) {
  return (
    <Stack spacing={2}>
      {Array.from(new Array(count)).map((_, index) => (
        <Card
          key={index}
          sx={{
            background: (theme) => theme.palette.mode === 'dark' ? 'rgba(18, 20, 32, 0.4)' : 'rgba(255, 255, 255, 0.4)',
            borderRadius: '16px',
            border: '1px solid',
            borderColor: (theme) => theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.04)',
            boxShadow: 'none'
          }}
        >
          <CardContent sx={{ p: '20px !important' }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Box sx={{ display: 'flex', gap: 1 }}>
                {/* Type Tag Skeleton */}
                <Skeleton 
                  variant="rounded" 
                  width={80} 
                  height={24} 
                  sx={(theme) => ({ bgcolor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.06)', borderRadius: '6px' })} 
                />
                {/* New Tag Skeleton */}
                <Skeleton 
                  variant="rounded" 
                  width={40} 
                  height={24} 
                  sx={(theme) => ({ bgcolor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.06)', borderRadius: '6px' })} 
                />
              </Box>
              {/* Relative Date Skeleton */}
              <Skeleton 
                variant="text" 
                width={60} 
                sx={(theme) => ({ bgcolor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.06)' })} 
              />
            </Box>

            {/* Message Skeleton */}
            <Skeleton 
              variant="text" 
              height={20} 
              width="90%" 
              sx={(theme) => ({ bgcolor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.06)', mb: 1 })} 
            />
            <Skeleton 
              variant="text" 
              height={20} 
              width="60%" 
              sx={(theme) => ({ bgcolor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.06)', mb: 2 })} 
            />

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              {/* Absolute Date Skeleton */}
              <Skeleton 
                variant="text" 
                width={120} 
                sx={(theme) => ({ bgcolor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.06)' })} 
              />
              {/* Button Skeleton */}
              <Skeleton 
                variant="rounded" 
                width={80} 
                height={28} 
                sx={(theme) => ({ bgcolor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.04)' : 'rgba(0, 0, 0, 0.06)', borderRadius: '6px' })} 
              />
            </Box>
          </CardContent>
        </Card>
      ))}
    </Stack>
  );
}
