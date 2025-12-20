import { Box, Typography } from "@mui/material";

export const BottomBrandingBar = () => {
  return (
    <Box
      sx={{
        height: 56,

        // Sophisticated dark gradient (always dark for contrast in both modes)
        background: (theme) => theme.palette.mode === 'light'
          ? "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)"
          : "linear-gradient(135deg, #0f172a 0%, #020617 100%)",

        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 1.5,

        // Enhanced border
        borderTop: (theme) => theme.palette.mode === 'light'
          ? "1.5px solid #334155"
          : "1.5px solid #1e293b",

        // Subtle inner glow
        boxShadow: "inset 0 1px 0 0 rgba(255, 255, 255, 0.05)",

        flexShrink: 0,
      }}
    >
      <Typography
        variant="body2"
        sx={{
          color: "#94a3b8",
          fontSize: "0.8125rem",
          fontWeight: 500,
          letterSpacing: "0.02em",
        }}
      >
        powered by
      </Typography>
      <Typography
        variant="body2"
        sx={{
          color: "#ffffff",
          fontWeight: 700,
          fontSize: "0.875rem",
          letterSpacing: "-0.01em",

          // Subtle text gradient
          background: "linear-gradient(135deg, #ffffff 0%, #e2e8f0 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        VectorShift
      </Typography>
    </Box>
  );
};
