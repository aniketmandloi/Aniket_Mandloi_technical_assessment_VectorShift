// toolbar.js
// Clean node palette with professional styling

import { Box, Typography, Stack, Divider } from "@mui/material";
import { DraggableNode } from "./draggableNode";
import { NODE_PALETTE } from "./nodes/registry";

export const PipelineToolbar = () => {
  return (
    <Box sx={{ p: 2, position: "relative" }}>
      {/* Section Title */}
      <Box sx={{ mb: 3 }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            color: "text.primary",
            fontSize: "0.875rem",
            mb: 1,
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          Nodes
        </Typography>
        <Divider sx={{ borderColor: "divider" }} />
        <Typography
          variant="caption"
          sx={{
            color: "text.secondary",
            fontSize: "0.75rem",
            display: "block",
            mt: 1,
          }}
        >
          {NODE_PALETTE.length} modules available
        </Typography>
      </Box>

      {/* Node Grid */}
      <Stack spacing={2}>
        {NODE_PALETTE.map((node) => (
          <DraggableNode key={node.type} type={node.type} label={node.label} />
        ))}
      </Stack>
    </Box>
  );
};
