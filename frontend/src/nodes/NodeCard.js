// NodeCard.js
// Shared MUI-based card component for all nodes
// Provides consistent styling, selection states, and header structure

import React from 'react';
import { Paper, Box, Typography } from '@mui/material';
import * as Icons from '@mui/icons-material';

/**
 * NodeCard - Reusable container for all node types
 * @param {string} title - Node title displayed in header
 * @param {string} icon - MUI icon name (optional)
 * @param {string} accentColor - Color for the accent border/header
 * @param {boolean} selected - Whether node is currently selected in ReactFlow
 * @param {React.ReactNode} children - Node body content (fields, custom content)
 */
export const NodeCard = ({
  title,
  icon,
  accentColor = '#6366f1',
  selected = false,
  children
}) => {
  // Dynamically get the icon component
  const IconComponent = icon && Icons[icon];

  return (
    <Paper
      elevation={selected ? 8 : 2}
      sx={{
        width: 240,
        minHeight: 100,
        backgroundColor: 'background.paper',
        border: selected ? `2px solid ${accentColor}` : '1px solid',
        borderColor: selected ? accentColor : 'divider',
        borderRadius: 2,
        overflow: 'hidden',
        transition: 'all 0.2s ease-in-out',
        '&:hover': {
          boxShadow: 4,
        }
      }}
    >
      {/* Header with icon and title */}
      <Box
        sx={{
          px: 2,
          py: 1,
          backgroundColor: accentColor,
          display: 'flex',
          alignItems: 'center',
          gap: 1,
        }}
      >
        {IconComponent && (
          <IconComponent
            sx={{
              fontSize: 18,
              color: 'white',
            }}
          />
        )}
        <Typography
          variant="subtitle2"
          sx={{
            color: 'white',
            fontWeight: 600,
            letterSpacing: 0.5,
          }}
        >
          {title}
        </Typography>
      </Box>

      {/* Body content */}
      <Box sx={{ p: 2 }}>
        {children}
      </Box>
    </Paper>
  );
};
