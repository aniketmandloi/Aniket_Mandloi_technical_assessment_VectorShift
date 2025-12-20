// NodeCard.js
// Clean, professional node cards with subtle shadows

import React from "react";
import { Box, Typography } from "@mui/material";
import * as Icons from "@mui/icons-material";

/**
 * NodeCard - Professional container for all node types
 * @param {string} title - Node title displayed in header
 * @param {string} icon - MUI icon name (optional)
 * @param {string} accentColor - Color for icon background and selection border
 * @param {boolean} selected - Whether node is currently selected in ReactFlow
 * @param {React.ReactNode} children - Node body content (fields, custom content)
 */
export const NodeCard = ({
  title,
  icon,
  accentColor = "#2563eb",
  selected = false,
  children,
}) => {
  // Dynamically get the icon component
  const IconComponent = icon && Icons[icon];

  return (
    <Box
      sx={{
        width: 280,
        minHeight: 120,
        position: "relative",

        // Layered background with subtle gradient
        background: (theme) => selected
          ? theme.palette.mode === 'light'
            ? `linear-gradient(135deg, ${accentColor}08 0%, #ffffff 100%)`
            : `linear-gradient(135deg, ${accentColor}12 0%, #1e293b 100%)`
          : theme.palette.mode === 'light'
            ? "linear-gradient(135deg, #ffffff 0%, #fafafa 100%)"
            : "linear-gradient(135deg, #1e293b 0%, #334155 100%)",

        // Sophisticated border system
        border: (theme) => selected
          ? `2px solid ${accentColor}`
          : `1.5px solid ${theme.palette.divider}`,
        borderRadius: 3,

        // Multi-layer shadow system for depth
        boxShadow: (theme) => selected
          ? `0 0 0 3px ${accentColor}15, 0 10px 25px -5px ${accentColor}30, 0 4px 12px -2px ${accentColor}20`
          : theme.palette.mode === 'light'
            ? `0 1px 3px 0 rgba(15, 23, 42, 0.08), 0 0 0 1px rgba(15, 23, 42, 0.02)`
            : `0 1px 3px 0 rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.05)`,

        // Smooth transitions
        transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",

        "&:hover": {
          borderColor: (theme) => selected ? accentColor : theme.palette.mode === 'light' ? "#cbd5e1" : "#475569",
          boxShadow: (theme) => selected
            ? `0 0 0 3px ${accentColor}20, 0 12px 30px -6px ${accentColor}35, 0 6px 16px -4px ${accentColor}25`
            : theme.palette.mode === 'light'
              ? `0 4px 12px -2px rgba(15, 23, 42, 0.12), 0 2px 8px -2px rgba(15, 23, 42, 0.08)`
              : `0 4px 12px -2px rgba(0, 0, 0, 0.5), 0 2px 8px -2px rgba(0, 0, 0, 0.3)`,
          transform: "translateY(-1px)",
        },

        "&:active": {
          transform: "translateY(0)",
          boxShadow: (theme) => selected
            ? `0 0 0 3px ${accentColor}15, 0 4px 12px -2px ${accentColor}25`
            : theme.palette.mode === 'light'
              ? `0 1px 4px 0 rgba(15, 23, 42, 0.1)`
              : `0 1px 4px 0 rgba(0, 0, 0, 0.4)`,
        },
      }}
    >
      {/* Header with gradient background */}
      <Box
        sx={{
          px: 2.5,
          py: 2,
          borderBottom: "1.5px solid",
          borderColor: (theme) => selected
            ? `${accentColor}20`
            : theme.palette.mode === 'light' ? "#f1f5f9" : "#0f172a",

          // Subtle gradient for visual interest
          background: `linear-gradient(180deg,
            ${accentColor}05 0%,
            ${accentColor}02 100%
          )`,

          display: "flex",
          alignItems: "center",
          gap: 2,
          borderTopLeftRadius: 12,
          borderTopRightRadius: 12,
        }}
      >
        {IconComponent && (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 36,
              height: 36,
              borderRadius: 2,

              // Vibrant gradient background for icon
              background: `linear-gradient(135deg,
                ${accentColor}20 0%,
                ${accentColor}10 100%
              )`,

              color: accentColor,

              // Subtle shadow for depth
              boxShadow: `
                0 2px 8px -2px ${accentColor}30,
                inset 0 1px 0 0 rgba(255, 255, 255, 0.4)
              `,

              transition: "all 0.2s ease",

              "&:hover": {
                transform: "scale(1.05)",
                boxShadow: `0 4px 12px -2px ${accentColor}40`,
              },
            }}
          >
            <IconComponent sx={{ fontSize: 20 }} />
          </Box>
        )}
        <Typography
          variant="subtitle2"
          sx={{
            color: "text.primary",
            fontWeight: 700,
            fontSize: "0.9375rem",
            letterSpacing: "-0.01em",
          }}
        >
          {title}
        </Typography>
      </Box>

      {/* Body content with enhanced spacing */}
      <Box
        sx={{
          p: 2.5,
          backgroundColor: "background.paper",
          borderBottomLeftRadius: 12,
          borderBottomRightRadius: 12,

          // Subtle inner shadow for depth
          boxShadow: (theme) => theme.palette.mode === 'light'
            ? "inset 0 1px 0 0 rgba(15, 23, 42, 0.03)"
            : "inset 0 1px 0 0 rgba(255, 255, 255, 0.05)",
        }}
      >
        {children}
      </Box>
    </Box>
  );
};
