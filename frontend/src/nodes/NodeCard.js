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
        width: 260,
        minHeight: 120,
        backgroundColor: "#ffffff",
        border: selected ? `2px solid ${accentColor}` : "1px solid #e5e7eb",
        borderRadius: 2,
        position: "relative",
        transition: "all 0.2s ease",
        boxShadow: selected
          ? "0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)"
          : "0 1px 3px 0 rgb(0 0 0 / 0.1)",
        "&:hover": {
          boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
          borderColor: selected ? accentColor : "#d1d5db",
        },
      }}
    >
      {/* Header with icon and title */}
      <Box
        sx={{
          px: 2,
          py: 1.5,
          borderBottom: "1px solid #e5e7eb",
          backgroundColor: "#fafafa",
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          borderTopLeftRadius: 2,
          borderTopRightRadius: 2,
        }}
      >
        {IconComponent && (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 28,
              height: 28,
              borderRadius: 1,
              backgroundColor: `${accentColor}15`,
              color: accentColor,
            }}
          >
            <IconComponent sx={{ fontSize: 16 }} />
          </Box>
        )}
        <Typography
          variant="subtitle2"
          sx={{
            color: "#111827",
            fontWeight: 600,
            fontSize: "0.875rem",
          }}
        >
          {title}
        </Typography>
      </Box>

      {/* Body content */}
      <Box sx={{ p: 2 }}>{children}</Box>
    </Box>
  );
};
