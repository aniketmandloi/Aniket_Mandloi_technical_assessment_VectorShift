// theme.js
// Apollo-Style Design System
// Professional light theme with clean aesthetics

import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#4f46e5", // Indigo-600 - sophisticated, modern
      light: "#818cf8", // Indigo-400
      dark: "#3730a3", // Indigo-800
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#14b8a6", // Teal-500 - distinctive, energetic
      light: "#5eead4", // Teal-300
      dark: "#0f766e", // Teal-700
      contrastText: "#ffffff",
    },
    accent: {
      main: "#a855f7", // Purple-500 - premium highlights
      light: "#c084fc", // Purple-400
      dark: "#7c3aed", // Purple-600
    },
    background: {
      default: "#f8fafc", // Slate-50 - softer than pure gray
      paper: "#ffffff", // Pure white for elevation
      elevated: "#fefefe", // Subtle elevation
      sunken: "#f1f5f9", // Slate-100 - recessed areas
    },
    text: {
      primary: "#0f172a", // Slate-900 - richer black
      secondary: "#64748b", // Slate-500
      tertiary: "#94a3b8", // Slate-400
    },
    divider: "#e2e8f0", // Slate-200
    success: {
      main: "#10b981", // Emerald-500
      light: "#6ee7b7", // Emerald-300
      bg: "#d1fae5", // Emerald-100
    },
    error: {
      main: "#ef4444", // Red-500
      light: "#fca5a5", // Red-300
      bg: "#fee2e2", // Red-100
    },
    warning: {
      main: "#f59e0b", // Amber-500
      light: "#fcd34d", // Amber-300
      bg: "#fef3c7", // Amber-100
    },
    info: {
      main: "#3b82f6", // Blue-500
      light: "#93c5fd", // Blue-300
      bg: "#dbeafe", // Blue-100
    },
  },
  shape: {
    borderRadius: 10, // Default to 10px - more modern than 6px
  },
  spacing: 8,
  typography: {
    fontFamily: [
      "Inter var",
      "Inter",
      "-apple-system",
      "BlinkMacSystemFont",
      '"Segoe UI"',
      "sans-serif",
    ].join(","),
    h1: {
      fontWeight: 800,
      fontSize: "2.5rem",
      lineHeight: 1.2,
      letterSpacing: "-0.04em", // Tighter = premium
    },
    h2: {
      fontWeight: 700,
      fontSize: "2rem",
      lineHeight: 1.25,
      letterSpacing: "-0.03em",
    },
    h3: {
      fontWeight: 700,
      fontSize: "1.5rem",
      lineHeight: 1.3,
      letterSpacing: "-0.02em",
    },
    h4: {
      fontWeight: 600,
      fontSize: "1.25rem",
      lineHeight: 1.4,
      letterSpacing: "-0.01em",
    },
    h5: {
      fontWeight: 600,
      fontSize: "1.125rem",
      lineHeight: 1.5,
      letterSpacing: "-0.005em",
    },
    h6: {
      fontWeight: 600,
      fontSize: "1rem",
      lineHeight: 1.5,
      letterSpacing: "0em",
    },
    body1: {
      fontSize: "1rem",
      lineHeight: 1.6, // Increased for readability
      letterSpacing: "0em",
    },
    body2: {
      fontSize: "0.875rem",
      lineHeight: 1.5,
      letterSpacing: "0em",
    },
    button: {
      textTransform: "none",
      fontWeight: 600, // Bolder for UI elements
      fontSize: "0.9375rem",
      letterSpacing: "0.01em",
    },
    caption: {
      fontSize: "0.75rem",
      lineHeight: 1.4,
      letterSpacing: "0.02em", // Wider for legibility
      color: "#64748b",
    },
    code: {
      fontFamily: '"JetBrains Mono", "Fira Code", monospace',
      fontSize: "0.875em",
      fontWeight: 500,
    },
  },
  shadows: [
    "none",
    // xs - subtle border effect
    "0 1px 2px 0 rgba(15, 23, 42, 0.05), 0 0 0 1px rgba(15, 23, 42, 0.02)",
    // sm - cards at rest
    "0 2px 4px -1px rgba(15, 23, 42, 0.08), 0 1px 2px -1px rgba(15, 23, 42, 0.04)",
    // md - hovering cards
    "0 4px 12px -2px rgba(15, 23, 42, 0.12), 0 2px 6px -2px rgba(15, 23, 42, 0.08)",
    // lg - panels and modals
    "0 8px 20px -4px rgba(15, 23, 42, 0.16), 0 4px 12px -2px rgba(15, 23, 42, 0.10)",
    // xl - floating elements
    "0 12px 32px -8px rgba(15, 23, 42, 0.20), 0 6px 16px -4px rgba(15, 23, 42, 0.12)",
    // 2xl - modals and overlays
    "0 16px 48px -12px rgba(15, 23, 42, 0.24), 0 8px 24px -6px rgba(15, 23, 42, 0.14)",
    // 3xl - maximum elevation
    "0 24px 64px -16px rgba(15, 23, 42, 0.28), 0 12px 32px -8px rgba(15, 23, 42, 0.16)",
    // Repeat for MUI's 24 shadow requirement
    "0 8px 20px -4px rgba(15, 23, 42, 0.16), 0 4px 12px -2px rgba(15, 23, 42, 0.10)",
    "0 12px 32px -8px rgba(15, 23, 42, 0.20), 0 6px 16px -4px rgba(15, 23, 42, 0.12)",
    "0 16px 48px -12px rgba(15, 23, 42, 0.24), 0 8px 24px -6px rgba(15, 23, 42, 0.14)",
    "0 24px 64px -16px rgba(15, 23, 42, 0.28), 0 12px 32px -8px rgba(15, 23, 42, 0.16)",
    "0 12px 32px -8px rgba(15, 23, 42, 0.20), 0 6px 16px -4px rgba(15, 23, 42, 0.12)",
    "0 16px 48px -12px rgba(15, 23, 42, 0.24), 0 8px 24px -6px rgba(15, 23, 42, 0.14)",
    "0 24px 64px -16px rgba(15, 23, 42, 0.28), 0 12px 32px -8px rgba(15, 23, 42, 0.16)",
    "0 12px 32px -8px rgba(15, 23, 42, 0.20), 0 6px 16px -4px rgba(15, 23, 42, 0.12)",
    "0 16px 48px -12px rgba(15, 23, 42, 0.24), 0 8px 24px -6px rgba(15, 23, 42, 0.14)",
    "0 24px 64px -16px rgba(15, 23, 42, 0.28), 0 12px 32px -8px rgba(15, 23, 42, 0.16)",
    "0 12px 32px -8px rgba(15, 23, 42, 0.20), 0 6px 16px -4px rgba(15, 23, 42, 0.12)",
    "0 16px 48px -12px rgba(15, 23, 42, 0.24), 0 8px 24px -6px rgba(15, 23, 42, 0.14)",
    "0 24px 64px -16px rgba(15, 23, 42, 0.28), 0 12px 32px -8px rgba(15, 23, 42, 0.16)",
    "0 12px 32px -8px rgba(15, 23, 42, 0.20), 0 6px 16px -4px rgba(15, 23, 42, 0.12)",
    "0 16px 48px -12px rgba(15, 23, 42, 0.24), 0 8px 24px -6px rgba(15, 23, 42, 0.14)",
    "0 24px 64px -16px rgba(15, 23, 42, 0.28), 0 12px 32px -8px rgba(15, 23, 42, 0.16)",
  ],
  components: {
    MuiCssBaseline: {
      styleOverrides: `
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&display=swap');

        * {
          cursor: default;
        }

        body {
          background-color: #f8fafc;
          color: #0f172a;
          scrollbar-color: #cbd5e1 #f1f5f9;
          cursor: default;
        }

        body::-webkit-scrollbar {
          width: 12px;
          height: 12px;
        }

        body::-webkit-scrollbar-thumb {
          background: #cbd5e1;
          border-radius: 6px;
          border: 3px solid #f1f5f9;
        }

        body::-webkit-scrollbar-track {
          background-color: #f1f5f9;
        }

        ::selection {
          background-color: #eef2ff;
          color: #4f46e5;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(-16px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.8;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }

        button, a {
          cursor: pointer !important;
        }

        input, textarea {
          cursor: text !important;
        }
      `,
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          backgroundColor: "#ffffff",
          border: "1.5px solid #e2e8f0",
          borderRadius: 10,
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          padding: "10px 20px",
          textTransform: "none",
          fontWeight: 600,
          fontSize: "0.9375rem",
          letterSpacing: "-0.005em",
          transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
          "&:active": {
            transform: "scale(0.97)",
          },
        },
        contained: {
          boxShadow: "0 2px 8px -2px rgba(15, 23, 42, 0.15)",
          "&:hover": {
            boxShadow: "0 4px 12px -2px rgba(15, 23, 42, 0.2)",
            transform: "translateY(-1px)",
          },
          "&:active": {
            boxShadow: "0 1px 4px 0 rgba(15, 23, 42, 0.12)",
            transform: "translateY(0) scale(0.97)",
          },
        },
        outlined: {
          borderWidth: "1.5px",
          "&:hover": {
            borderWidth: "1.5px",
            backgroundColor: "rgba(79, 70, 229, 0.04)",
          },
        },
        text: {
          "&:hover": {
            backgroundColor: "rgba(79, 70, 229, 0.06)",
          },
        },
        sizeSmall: {
          padding: "6px 14px",
          fontSize: "0.875rem",
        },
        sizeLarge: {
          padding: "14px 28px",
          fontSize: "1rem",
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            backgroundColor: "#ffffff",
            borderRadius: 10,
            "& fieldset": {
              borderColor: "#e2e8f0",
              borderWidth: 1.5,
              transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
            },
            "&:hover fieldset": {
              borderColor: "#cbd5e1",
              boxShadow: "0 0 0 3px rgba(79, 70, 229, 0.05)",
            },
            "&.Mui-focused fieldset": {
              borderColor: "#4f46e5",
              borderWidth: 2,
              boxShadow:
                "0 0 0 3px rgba(79, 70, 229, 0.1), 0 2px 8px -2px rgba(79, 70, 229, 0.2)",
            },
            "&.Mui-error fieldset": {
              borderColor: "#ef4444",
            },
          },
          "& .MuiInputBase-input": {
            color: "#0f172a",
            fontSize: "0.9375rem",
            padding: "12px 14px",
            "&::placeholder": {
              color: "#94a3b8",
              opacity: 1,
            },
          },
          "& .MuiInputLabel-root": {
            color: "#64748b",
            fontSize: "0.9375rem",
            fontWeight: 500,
            "&.Mui-focused": {
              color: "#4f46e5",
              fontWeight: 600,
            },
            "&.Mui-error": {
              color: "#ef4444",
            },
          },
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          "&:hover": {
            "& .MuiOutlinedInput-notchedOutline": {
              boxShadow: "0 0 0 3px rgba(79, 70, 229, 0.05)",
            },
          },
        },
        icon: {
          color: "#64748b",
          transition: "transform 0.2s ease",
        },
        iconOpen: {
          transform: "rotate(180deg)",
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          borderRadius: 10,
          marginTop: 8,
          boxShadow:
            "0 12px 32px -8px rgba(15, 23, 42, 0.18), 0 4px 16px -4px rgba(15, 23, 42, 0.12), 0 0 0 1px rgba(15, 23, 42, 0.05)",
          border: "1.5px solid #e2e8f0",
        },
        list: {
          padding: "8px",
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          padding: "10px 14px",
          fontSize: "0.9375rem",
          transition: "all 0.15s cubic-bezier(0.4, 0, 0.2, 1)",
          "&:hover": {
            backgroundColor: "#eef2ff",
            color: "#4f46e5",
          },
          "&.Mui-selected": {
            backgroundColor: "#eef2ff",
            color: "#4f46e5",
            fontWeight: 600,
            "&:hover": {
              backgroundColor: "#e0e7ff",
            },
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: "#ffffff",
          border: "1.5px solid #e2e8f0",
          borderRadius: 12,
          boxShadow:
            "0 2px 4px -1px rgba(15, 23, 42, 0.08), 0 1px 2px -1px rgba(15, 23, 42, 0.04)",
        },
      },
    },
  },
});

export default theme;
