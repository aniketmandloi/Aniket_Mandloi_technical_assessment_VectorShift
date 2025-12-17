// reactflowGlobalStyles.js
// Professional ReactFlow styling with clean aesthetics

import { GlobalStyles } from "@mui/material";

export const ReactFlowGlobalStyles = () => (
  <GlobalStyles
    styles={{
      // Canvas background
      ".react-flow": {
        backgroundColor: "#f5f7fa",
      },

      // Node selection - no default ring (NodeCard handles it)
      ".react-flow__node": {
        "&.selected": {
          boxShadow: "none",
        },
      },

      // Handle styling - clean circles
      ".react-flow__handle": {
        width: "12px",
        height: "12px",
        border: "2px solid #ffffff",
        borderRadius: "50%",
        transition: "all 0.2s ease",
        "&:hover": {
          transform: "scale(1.3)",
          boxShadow: "0 2px 4px rgb(0 0 0 / 0.2)",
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

      // Source handles (blue)
      ".react-flow__handle-right": {
        backgroundColor: "#2563eb",
      },

      // Target handles (green)
      ".react-flow__handle-left": {
        backgroundColor: "#10b981",
      },

      // Edge styling - professional gray connections
      ".react-flow__edge-path": {
        stroke: "#9ca3af",
        strokeWidth: 2,
      },

      ".react-flow__edge": {
        "&.selected .react-flow__edge-path": {
          stroke: "#2563eb",
          strokeWidth: 2.5,
        },
        "&.animated .react-flow__edge-path": {
          strokeDasharray: "5, 5",
        },
      },

      // Connection line (while dragging) - blue
      ".react-flow__connectionline": {
        stroke: "#2563eb",
        strokeWidth: 2,
      },

      // Controls styling - clean, modern
      ".react-flow__controls": {
        backgroundColor: "#ffffff",
        border: "1px solid #e5e7eb",
        borderRadius: 8,
        boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
        button: {
          backgroundColor: "#ffffff",
          border: "none",
          borderBottom: "1px solid #e5e7eb",
          color: "#111827",
          transition: "all 0.2s ease",
          "&:hover": {
            backgroundColor: "#f3f4f6",
            color: "#2563eb",
          },
          "&:last-child": {
            borderBottom: "none",
          },
          svg: {
            fill: "currentColor",
          },
        },
      },

      // MiniMap styling - clean aesthetic
      ".react-flow__minimap": {
        backgroundColor: "#ffffff",
        border: "1px solid #e5e7eb",
        borderRadius: 8,
        boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
      },

      ".react-flow__minimap-mask": {
        fill: "rgba(37, 99, 235, 0.1)",
        stroke: "#2563eb",
        strokeWidth: 1,
      },

      ".react-flow__minimap-node": {
        fill: "#2563eb",
        stroke: "#1e40af",
        strokeWidth: 1,
      },

      // Background pattern
      ".react-flow__background": {
        backgroundColor: "transparent",
      },

      // Selection box - blue
      ".react-flow__selection": {
        backgroundColor: "rgba(37, 99, 235, 0.1)",
        border: "1px dashed #2563eb",
      },

      // Attribution
      ".react-flow__attribution": {
        display: "none",
      },
    }}
  />
);
