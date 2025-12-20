// reactflowGlobalStyles.js
// Professional ReactFlow styling with clean aesthetics
// Supports both light and dark themes

import { GlobalStyles, useTheme } from "@mui/material";

export const ReactFlowGlobalStyles = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  return (
    <GlobalStyles
      styles={{
        // Canvas background with subtle gradient
        ".react-flow": {
          background: isDark
            ? "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)"
            : "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
        },

        // Node selection - no default ring (NodeCard handles it)
        ".react-flow__node": {
          "&.selected": {
            boxShadow: "none",
          },
        },

        // Handle styling - premium circles with glow
        ".react-flow__handle": {
          width: "14px",
          height: "14px",
          border: isDark ? "2.5px solid #1e293b" : "2.5px solid #ffffff",
          borderRadius: "50%",
          boxShadow: isDark
            ? "0 2px 8px -2px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.1)"
            : "0 2px 8px -2px rgba(15, 23, 42, 0.3), 0 0 0 1px rgba(15, 23, 42, 0.1)",
          transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
          "&:hover": {
            transform: "scale(1.4)",
            boxShadow: isDark
              ? "0 4px 12px -2px rgba(0, 0, 0, 0.6), 0 0 0 2px rgba(30, 41, 59, 1)"
              : "0 4px 12px -2px rgba(15, 23, 42, 0.4), 0 0 0 2px rgba(255, 255, 255, 1)",
          },
        },

        ".react-flow__handle-top, .react-flow__handle-bottom": {
          left: "50%",
          transform: "translateX(-50%)",
        },

        ".react-flow__handle-left, .react-flow__handle-right": {
          top: "50%",
          transform: "translateY(-50%)",
        },

        // Source handles (gradient green/emerald)
        ".react-flow__handle-right, .react-flow__handle.source": {
          background: isDark
            ? "linear-gradient(135deg, #34d399 0%, #10b981 100%)"
            : "linear-gradient(135deg, #10b981 0%, #059669 100%)",
          "&:hover": {
            boxShadow: isDark
              ? `0 4px 12px -2px rgba(52, 211, 153, 0.6),
                 0 0 0 2px rgba(30, 41, 59, 1),
                 0 0 0 4px rgba(52, 211, 153, 0.3)`
              : `0 4px 12px -2px rgba(16, 185, 129, 0.5),
                 0 0 0 2px rgba(255, 255, 255, 1),
                 0 0 0 4px rgba(16, 185, 129, 0.2)`,
          },
        },

        // Target handles (gradient indigo)
        ".react-flow__handle-left, .react-flow__handle.target": {
          background: isDark
            ? "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)"
            : "linear-gradient(135deg, #4f46e5 0%, #4338ca 100%)",
          "&:hover": {
            boxShadow: isDark
              ? `0 4px 12px -2px rgba(99, 102, 241, 0.6),
                 0 0 0 2px rgba(30, 41, 59, 1),
                 0 0 0 4px rgba(99, 102, 241, 0.3)`
              : `0 4px 12px -2px rgba(79, 70, 229, 0.5),
                 0 0 0 2px rgba(255, 255, 255, 1),
                 0 0 0 4px rgba(79, 70, 229, 0.2)`,
          },
        },

        // Edge styling - sophisticated connections
        ".react-flow__edge-path": {
          stroke: isDark ? "#64748b" : "#94a3b8",
          strokeWidth: 2.5,
          transition: "all 0.25s ease",
        },

        ".react-flow__edge": {
          "&.selected .react-flow__edge-path": {
            stroke: theme.palette.primary.main,
            strokeWidth: 3,
            strokeDasharray: "8, 4",
            animation: "dash 20s linear infinite",
          },
          "&:hover .react-flow__edge-path": {
            stroke: theme.palette.primary.main,
            strokeWidth: 3,
          },
          "&.animated .react-flow__edge-path": {
            strokeDasharray: "5, 5",
            animation: "dash 0.5s linear infinite",
          },
        },

        // Dash animation keyframes
        "@keyframes dash": {
          to: {
            strokeDashoffset: "-1000",
          },
        },

        // Connection line (while dragging) - gradient
        ".react-flow__connectionline": {
          stroke: theme.palette.primary.main,
          strokeWidth: 2.5,
          strokeDasharray: "8, 4",
          animation: "dash 0.5s linear infinite",
        },

        // Controls styling - premium panel
        ".react-flow__controls": {
          background: isDark
            ? "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)"
            : "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
          border: `1.5px solid ${theme.palette.divider}`,
          borderRadius: 12,
          boxShadow: isDark
            ? `0 8px 20px -4px rgba(0, 0, 0, 0.5),
               0 4px 12px -2px rgba(0, 0, 0, 0.3)`
            : `0 8px 20px -4px rgba(15, 23, 42, 0.12),
               0 4px 12px -2px rgba(15, 23, 42, 0.08)`,
          backdropFilter: "blur(8px)",
          backgroundColor: isDark
            ? "rgba(30, 41, 59, 0.9)"
            : "rgba(255, 255, 255, 0.9)",
          button: {
            backgroundColor: "transparent",
            border: "none",
            borderBottom: isDark ? "1.5px solid #0f172a" : "1.5px solid #f1f5f9",
            color: theme.palette.text.secondary,
            transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
            "&:hover": {
              backgroundColor: isDark ? "#312e81" : "#eef2ff",
              color: theme.palette.primary.main,
              boxShadow: isDark
                ? "inset 0 0 0 1px rgba(99, 102, 241, 0.2)"
                : "inset 0 0 0 1px rgba(79, 70, 229, 0.1)",
            },
            "&:active": {
              backgroundColor: isDark ? "#3730a3" : "#e0e7ff",
              transform: "scale(0.95)",
            },
            "&:last-child": {
              borderBottom: "none",
            },
            svg: {
              fill: "currentColor",
              transition: "transform 0.2s ease",
            },
            "&:hover svg": {
              transform: "scale(1.1)",
            },
          },
        },

        // MiniMap styling - premium aesthetic
        ".react-flow__minimap": {
          background: isDark
            ? "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)"
            : "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
          border: `1.5px solid ${theme.palette.divider}`,
          borderRadius: 12,
          boxShadow: isDark
            ? `0 8px 20px -4px rgba(0, 0, 0, 0.5),
               0 4px 12px -2px rgba(0, 0, 0, 0.3)`
            : `0 8px 20px -4px rgba(15, 23, 42, 0.12),
               0 4px 12px -2px rgba(15, 23, 42, 0.08)`,
          backdropFilter: "blur(8px)",
          backgroundColor: isDark
            ? "rgba(30, 41, 59, 0.9)"
            : "rgba(255, 255, 255, 0.9)",
        },

        ".react-flow__minimap-mask": {
          fill: isDark
            ? "rgba(99, 102, 241, 0.15)"
            : "rgba(79, 70, 229, 0.12)",
          stroke: theme.palette.primary.main,
          strokeWidth: 2,
          rx: 4,
        },

        ".react-flow__minimap-node": {
          fill: theme.palette.primary.main,
          stroke: theme.palette.primary.dark,
          strokeWidth: 1.5,
          rx: 2,
          "&[data-selected='true']": {
            fill: isDark ? "#c084fc" : "#a855f7",
            stroke: isDark ? "#a855f7" : "#7c3aed",
          },
        },

        // Background pattern
        ".react-flow__background": {
          backgroundColor: "transparent",
        },

        // Selection box - indigo
        ".react-flow__selection": {
          backgroundColor: isDark
            ? "rgba(99, 102, 241, 0.15)"
            : "rgba(79, 70, 229, 0.1)",
          border: `1.5px dashed ${theme.palette.primary.main}`,
        },

        // Attribution
        ".react-flow__attribution": {
          display: "none",
        },
      }}
    />
  );
};
