// submit.js
// Clean floating submit button with backend integration

import { useState } from "react";
import { Button, Snackbar, Alert, CircularProgress } from "@mui/material";
import { PlayArrow } from "@mui/icons-material";
import { useStore } from "./store";

export const SubmitButton = () => {
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);

  const handleSubmit = async () => {
    setLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:8000/pipelines/parse", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nodes,
          edges,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result = await response.json();

      // Display success message with results
      const dagStatus = result.is_dag ? "Yes" : "No";
      setSnackbar({
        open: true,
        message: `Nodes: ${result.num_nodes} • Edges: ${result.num_edges} • DAG: ${dagStatus}`,
        severity: result.is_dag ? "success" : "warning",
      });
    } catch (error) {
      // Display error message
      setSnackbar({
        open: true,
        message: `Failed to parse pipeline: ${error.message}`,
        severity: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  return (
    <>
      <Button
        variant="contained"
        color="primary"
        size="large"
        startIcon={
          loading ? (
            <CircularProgress size={20} color="inherit" />
          ) : (
            <PlayArrow />
          )
        }
        disabled={loading}
        onClick={handleSubmit}
        sx={{
          position: "fixed",
          bottom: 32,
          right: 32,
          minWidth: 200,
          px: 4,
          py: 1.75,

          fontWeight: 700,
          fontSize: "1rem",
          letterSpacing: "-0.01em",

          // Vibrant gradient
          background: "linear-gradient(135deg, #4f46e5 0%, #3730a3 100%)",

          borderRadius: 3,

          // Multi-layer shadow with glow
          boxShadow: `
            0 16px 32px -8px rgba(79, 70, 229, 0.4),
            0 8px 20px -4px rgba(79, 70, 229, 0.3),
            0 0 0 1px rgba(79, 70, 229, 0.1),
            inset 0 1px 0 0 rgba(255, 255, 255, 0.2)
          `,

          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",

          "&:hover": {
            background: "linear-gradient(135deg, #3730a3 0%, #312e81 100%)",
            boxShadow: `
              0 20px 40px -10px rgba(79, 70, 229, 0.5),
              0 12px 28px -6px rgba(79, 70, 229, 0.35),
              0 0 0 1px rgba(79, 70, 229, 0.15),
              inset 0 1px 0 0 rgba(255, 255, 255, 0.25)
            `,
            transform: "translateY(-2px) scale(1.02)",
          },

          "&:active": {
            transform: "translateY(0) scale(0.98)",
            boxShadow: `
              0 8px 20px -4px rgba(79, 70, 229, 0.35),
              0 4px 12px -2px rgba(79, 70, 229, 0.25),
              inset 0 1px 0 0 rgba(255, 255, 255, 0.15)
            `,
          },

          "&:disabled": {
            background: "linear-gradient(135deg, #cbd5e1 0%, #94a3b8 100%)",
            boxShadow: "0 4px 12px -2px rgba(15, 23, 42, 0.15)",
            opacity: 1,
          },

          // Loading animation
          ...(loading && {
            animation: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
          }),
        }}
      >
        {loading ? "Running..." : "Run Pipeline"}
      </Button>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={handleCloseSnackbar}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};
