import React from "react";
import ReactDOM from "react-dom/client";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import "./index.css";
import App from "./App";
import theme from "./theme";

// Suppress ResizeObserver loop error (harmless React/ReactFlow timing issue)
// This error occurs when ResizeObserver detects size changes in rapid succession
// It's a known issue and safe to ignore: https://github.com/WICG/resize-observer/issues/38
const resizeObserverErrorHandler = (event) => {
  if (
    event.message ===
      "ResizeObserver loop completed with undelivered notifications." ||
    event.message === "ResizeObserver loop limit exceeded"
  ) {
    event.stopImmediatePropagation();
    event.preventDefault();
    return;
  }
};

window.addEventListener("error", resizeObserverErrorHandler);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </React.StrictMode>
);
