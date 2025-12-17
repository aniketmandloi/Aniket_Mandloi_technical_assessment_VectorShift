import { Box, Typography } from "@mui/material";

export const BottomBrandingBar = () => {
  return (
    <Box
      sx={{
        height: 48,
        backgroundColor: "#1f2937",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 1,
        borderTop: "1px solid #374151",
        flexShrink: 0,
      }}
    >
      <Typography
        variant="body2"
        sx={{
          color: "#9ca3af",
          fontSize: "0.875rem",
        }}
      >
        curated by
      </Typography>
      <Typography
        variant="body2"
        sx={{
          color: "#ffffff",
          fontWeight: 600,
          fontSize: "0.875rem",
        }}
      >
        Your Company
      </Typography>
    </Box>
  );
};
