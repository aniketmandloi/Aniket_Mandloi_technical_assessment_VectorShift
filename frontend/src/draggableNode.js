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
        backgroundColor: "#ffffff",
        border: "1px solid #e5e7eb",
        borderRadius: 2,
        padding: "12px 16px",
        transition: "all 0.2s ease",
        "&:hover": {
          borderColor: accentColor,
          boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
        },
        "&:active": {
          cursor: "grabbing",
          transform: "scale(0.98)",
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
        {/* Icon */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 32,
            height: 32,
            borderRadius: 1,
            backgroundColor: `${accentColor}15`,
            color: accentColor,
          }}
        >
          <IconComponent sx={{ fontSize: 18 }} />
        </Box>

        {/* Label */}
        <Typography
          variant="body2"
          sx={{
            fontWeight: 500,
            color: "#111827",
            fontSize: "0.875rem",
          }}
        >
          {label}
        </Typography>
      </Box>
    </Box>
  );
};
