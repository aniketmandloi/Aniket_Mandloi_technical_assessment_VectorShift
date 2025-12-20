// draggableNode.js
// Clean palette tiles with professional styling

import { Box, Typography } from "@mui/material";
import * as Icons from "@mui/icons-material";
import { NODE_DEFS } from "./nodes/registry";

export const DraggableNode = ({ type, label }) => {
  const nodeDef = NODE_DEFS[type];
  const IconComponent = nodeDef?.icon ? Icons[nodeDef.icon] : Icons.Circle;
  const accentColor = nodeDef?.accentColor || "#2563eb";

  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.dataTransfer.setData(
      "application/reactflow",
      JSON.stringify(appData)
    );
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <Box
      className={type}
      onDragStart={(event) => onDragStart(event, type)}
      draggable
      sx={{
        cursor: "grab",
        position: "relative",

        // Gradient background for depth
        background: (theme) => theme.palette.mode === 'light'
          ? "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)"
          : "linear-gradient(135deg, #1e293b 0%, #334155 100%)",

        // Sophisticated border
        border: (theme) => `1.5px solid ${theme.palette.divider}`,
        borderRadius: 2.5,
        padding: "14px 18px",

        // Multi-layer shadow
        boxShadow: (theme) => theme.palette.mode === 'light'
          ? `0 1px 3px 0 rgba(15, 23, 42, 0.06), 0 0 0 1px rgba(15, 23, 42, 0.02)`
          : `0 1px 3px 0 rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.05)`,

        // Smooth transition with custom easing
        transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",

        // Accent bar on the left
        "&::before": {
          content: '""',
          position: "absolute",
          left: 0,
          top: "20%",
          bottom: "20%",
          width: 3,
          background: `linear-gradient(180deg, ${accentColor} 0%, ${accentColor}80 100%)`,
          borderRadius: "0 2px 2px 0",
          opacity: 0,
          transition: "opacity 0.2s ease",
        },

        "&:hover": {
          borderColor: accentColor,
          background: (theme) => theme.palette.mode === 'light'
            ? `linear-gradient(135deg, ${accentColor}03 0%, #ffffff 100%)`
            : `linear-gradient(135deg, ${accentColor}05 0%, #1e293b 100%)`,
          boxShadow: (theme) => theme.palette.mode === 'light'
            ? `0 4px 12px -2px ${accentColor}20, 0 2px 8px -2px rgba(15, 23, 42, 0.08)`
            : `0 4px 12px -2px ${accentColor}30, 0 2px 8px -2px rgba(0, 0, 0, 0.3)`,
          transform: "translateX(4px)", // Slide right on hover

          "&::before": {
            opacity: 1,
          },
        },

        "&:active": {
          cursor: "grabbing",
          transform: "scale(0.97) translateX(2px)",
          boxShadow: (theme) => theme.palette.mode === 'light'
            ? `0 2px 6px -1px ${accentColor}15, 0 1px 4px -1px rgba(15, 23, 42, 0.06)`
            : `0 2px 6px -1px ${accentColor}20, 0 1px 4px -1px rgba(0, 0, 0, 0.3)`,
        },
      }}
    >
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.5,
        }}
      >
        {/* Icon with gradient background */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 40,
            height: 40,
            borderRadius: 2.5,

            // Vibrant gradient
            background: `linear-gradient(135deg,
              ${accentColor}18 0%,
              ${accentColor}08 100%
            )`,

            color: accentColor,

            // Subtle shadow and glow
            boxShadow: (theme) => theme.palette.mode === 'light'
              ? `0 2px 8px -2px ${accentColor}25, inset 0 1px 0 0 rgba(255, 255, 255, 0.3)`
              : `0 2px 8px -2px ${accentColor}35, inset 0 1px 0 0 rgba(255, 255, 255, 0.1)`,

            transition: "all 0.2s ease",

            // Icon container hover effect
            "& svg": {
              transition: "transform 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
            },
          }}
        >
          <IconComponent
            sx={{
              fontSize: 22,
              filter: `drop-shadow(0 1px 2px ${accentColor}30)`,
            }}
          />
        </Box>

        {/* Label */}
        <Typography
          variant="body2"
          sx={{
            fontWeight: 600,
            color: "text.primary",
            fontSize: "0.9375rem",
            letterSpacing: "-0.005em",
          }}
        >
          {label}
        </Typography>
      </Box>
    </Box>
  );
};
