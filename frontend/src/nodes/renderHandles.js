// renderHandles.js
// Utility for rendering ReactFlow handles from schema definitions
// Automatically distributes handles and applies consistent styling

import React from "react";
import { Handle, Position } from "reactflow";

/**
 * Renders handles for a node based on its schema definition
 * @param {string} nodeId - The node's unique ID
 * @param {Array} handlesSchema - Array of handle definitions from NODE_DEFS
 * @returns {React.ReactNode} - Array of Handle components
 */
export const renderHandles = (nodeId, handlesSchema = []) => {
  if (!handlesSchema || handlesSchema.length === 0) {
    return null;
  }

  // Group handles by side to calculate positions
  const handlesBySide = {
    left: handlesSchema.filter((h) => h.side === "left"),
    right: handlesSchema.filter((h) => h.side === "right"),
    top: handlesSchema.filter((h) => h.side === "top"),
    bottom: handlesSchema.filter((h) => h.side === "bottom"),
  };

  const handles = [];

  // Process each side
  Object.entries(handlesBySide).forEach(([side, sideHandles]) => {
    sideHandles.forEach((handleDef, index) => {
      const {
        kind, // 'source' or 'target'
        idSuffix,
        topPct, // optional: explicit top percentage
      } = handleDef;

      // Calculate position: use explicit topPct or distribute evenly
      const position =
        topPct !== undefined
          ? topPct
          : ((index + 1) / (sideHandles.length + 1)) * 100;

      // Map side to ReactFlow Position
      const positionMap = {
        left: Position.Left,
        right: Position.Right,
        top: Position.Top,
        bottom: Position.Bottom,
      };

      const handleId = `${nodeId}-${idSuffix}`;

      handles.push(
        <Handle
          key={handleId}
          type={kind}
          position={positionMap[side]}
          id={handleId}
          style={{
            top:
              side === "left" || side === "right" ? `${position}%` : undefined,
            left:
              side === "top" || side === "bottom" ? `${position}%` : undefined,
            width: 12,
            height: 12,
            border: "2px solid #fff",
            background: kind === "source" ? "#10b981" : "#3b82f6",
            transition: "all 0.2s ease",
          }}
        />
      );
    });
  });

  return handles;
};
