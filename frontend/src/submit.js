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
          bottom: 24,
          right: 24,
          minWidth: 180,
          fontWeight: 600,
          boxShadow:
            "0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)",
          "&:hover": {
            boxShadow:
              "0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)",
          },
          "&:disabled": {
            opacity: 0.7,
          },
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
