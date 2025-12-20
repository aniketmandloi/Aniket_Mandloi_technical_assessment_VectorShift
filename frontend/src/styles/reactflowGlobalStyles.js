// reactflowGlobalStyles.js
// Professional ReactFlow styling with clean aesthetics

import { GlobalStyles } from "@mui/material";

export const ReactFlowGlobalStyles = () => (
  <GlobalStyles
    styles={{
      // Canvas background with subtle gradient
      ".react-flow": {
        background: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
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
        border: "2.5px solid #ffffff",
        borderRadius: "50%",
        boxShadow: "0 2px 8px -2px rgba(15, 23, 42, 0.3), 0 0 0 1px rgba(15, 23, 42, 0.1)",
        transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
        "&:hover": {
          transform: "scale(1.4)",
          boxShadow: "0 4px 12px -2px rgba(15, 23, 42, 0.4), 0 0 0 2px rgba(255, 255, 255, 1)",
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

      // Source handles (gradient green)
      ".react-flow__handle-right, .react-flow__handle.source": {
        background: "linear-gradient(135deg, #10b981 0%, #059669 100%)",
        "&:hover": {
          boxShadow: `
            0 4px 12px -2px rgba(16, 185, 129, 0.5),
            0 0 0 2px rgba(255, 255, 255, 1),
            0 0 0 4px rgba(16, 185, 129, 0.2)
          `,
        },
      },

      // Target handles (gradient indigo)
      ".react-flow__handle-left, .react-flow__handle.target": {
        background: "linear-gradient(135deg, #4f46e5 0%, #4338ca 100%)",
        "&:hover": {
          boxShadow: `
            0 4px 12px -2px rgba(79, 70, 229, 0.5),
            0 0 0 2px rgba(255, 255, 255, 1),
            0 0 0 4px rgba(79, 70, 229, 0.2)
          `,
        },
      },

      // Edge styling - sophisticated connections
      ".react-flow__edge-path": {
        stroke: "#94a3b8",
        strokeWidth: 2.5,
        transition: "all 0.25s ease",
      },

      ".react-flow__edge": {
        "&.selected .react-flow__edge-path": {
          stroke: "#4f46e5",
          strokeWidth: 3,
          strokeDasharray: "8, 4",
          animation: "dash 20s linear infinite",
        },
        "&:hover .react-flow__edge-path": {
          stroke: "#4f46e5",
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
        stroke: "#4f46e5",
        strokeWidth: 2.5,
        strokeDasharray: "8, 4",
        animation: "dash 0.5s linear infinite",
      },

      // Controls styling - premium panel
      ".react-flow__controls": {
        background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
        border: "1.5px solid #e2e8f0",
        borderRadius: 12,
        boxShadow: `
          0 8px 20px -4px rgba(15, 23, 42, 0.12),
          0 4px 12px -2px rgba(15, 23, 42, 0.08)
        `,
        backdropFilter: "blur(8px)",
        backgroundColor: "rgba(255, 255, 255, 0.9)",
        button: {
          backgroundColor: "transparent",
          border: "none",
          borderBottom: "1.5px solid #f1f5f9",
          color: "#64748b",
          transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
          "&:hover": {
            backgroundColor: "#eef2ff",
            color: "#4f46e5",
            boxShadow: "inset 0 0 0 1px rgba(79, 70, 229, 0.1)",
          },
          "&:active": {
            backgroundColor: "#e0e7ff",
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
        background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
        border: "1.5px solid #e2e8f0",
        borderRadius: 12,
        boxShadow: `
          0 8px 20px -4px rgba(15, 23, 42, 0.12),
          0 4px 12px -2px rgba(15, 23, 42, 0.08)
        `,
        backdropFilter: "blur(8px)",
        backgroundColor: "rgba(255, 255, 255, 0.9)",
      },

      ".react-flow__minimap-mask": {
        fill: "rgba(79, 70, 229, 0.12)",
        stroke: "#4f46e5",
        strokeWidth: 2,
        rx: 4,
      },

      ".react-flow__minimap-node": {
        fill: "#4f46e5",
        stroke: "#3730a3",
        strokeWidth: 1.5,
        rx: 2,
        "&[data-selected='true']": {
          fill: "#a855f7",
          stroke: "#7c3aed",
        },
      },

      // Background pattern
      ".react-flow__background": {
        backgroundColor: "transparent",
      },

      // Selection box - indigo
      ".react-flow__selection": {
        backgroundColor: "rgba(79, 70, 229, 0.1)",
        border: "1.5px dashed #4f46e5",
      },

      // Attribution
      ".react-flow__attribution": {
        display: "none",
      },
    }}
  />
);
