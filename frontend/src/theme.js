// theme.js
// Apollo-Style Design System
// Professional theme with clean aesthetics supporting both light and dark modes

import { createTheme } from "@mui/material/styles";

/**
 * Creates a MUI theme with support for light and dark modes
 * @param {string} mode - 'light' or 'dark'
 * @returns {Theme} MUI theme object
 */
export const createAppTheme = (mode) => createTheme({
  palette: {
    mode,
    primary: {
      main: mode === 'light' ? "#4f46e5" : "#6366f1", // Indigo-600/500
      light: mode === 'light' ? "#818cf8" : "#a5b4fc", // Indigo-400/300
      dark: mode === 'light' ? "#3730a3" : "#4f46e5", // Indigo-800/600
      contrastText: "#ffffff",
    },
    secondary: {
      main: mode === 'light' ? "#14b8a6" : "#2dd4bf", // Teal-500/400
      light: mode === 'light' ? "#5eead4" : "#5eead4", // Teal-300
      dark: mode === 'light' ? "#0f766e" : "#14b8a6", // Teal-700/500
      contrastText: mode === 'light' ? "#ffffff" : "#0f172a",
    },
    accent: {
      main: mode === 'light' ? "#a855f7" : "#c084fc", // Purple-500/400
      light: mode === 'light' ? "#c084fc" : "#e9d5ff", // Purple-400/200
      dark: mode === 'light' ? "#7c3aed" : "#a855f7", // Purple-600/500
    },
    background: {
      default: mode === 'light' ? "#f8fafc" : "#0f172a", // Slate-50/900
      paper: mode === 'light' ? "#ffffff" : "#1e293b", // White/Slate-800
      elevated: mode === 'light' ? "#fefefe" : "#334155", // Slate-700
      sunken: mode === 'light' ? "#f1f5f9" : "#020617", // Slate-100/950
    },
    text: {
      primary: mode === 'light' ? "#0f172a" : "#f1f5f9", // Slate-900/100
      secondary: mode === 'light' ? "#64748b" : "#cbd5e1", // Slate-500/300
      tertiary: "#94a3b8", // Slate-400 - same for both modes
    },
    divider: mode === 'light' ? "#e2e8f0" : "#334155", // Slate-200/700
    success: {
      main: mode === 'light' ? "#10b981" : "#34d399", // Emerald-500/400
      light: mode === 'light' ? "#6ee7b7" : "#6ee7b7", // Emerald-300
      bg: mode === 'light' ? "#d1fae5" : "#064e3b", // Emerald-100/900
    },
    error: {
      main: mode === 'light' ? "#ef4444" : "#f87171", // Red-500/400
      light: mode === 'light' ? "#fca5a5" : "#fca5a5", // Red-300
      bg: mode === 'light' ? "#fee2e2" : "#7f1d1d", // Red-100/900
    },
    warning: {
      main: mode === 'light' ? "#f59e0b" : "#fbbf24", // Amber-500/400
      light: mode === 'light' ? "#fcd34d" : "#fcd34d", // Amber-300
      bg: mode === 'light' ? "#fef3c7" : "#78350f", // Amber-100/900
    },
    info: {
      main: mode === 'light' ? "#3b82f6" : "#60a5fa", // Blue-500/400
      light: mode === 'light' ? "#93c5fd" : "#93c5fd", // Blue-300
      bg: mode === 'light' ? "#dbeafe" : "#1e3a8a", // Blue-100/900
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
      color: mode === 'light' ? "#64748b" : "#cbd5e1",
    },
    code: {
      fontFamily: '"JetBrains Mono", "Fira Code", monospace',
      fontSize: "0.875em",
      fontWeight: 500,
    },
  },
  shadows: mode === 'light'
    ? [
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
      ]
    : [
        "none",
        // xs - subtle highlight effect for dark mode
        "0 1px 2px 0 rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.05)",
        // sm - cards at rest
        "0 2px 4px -1px rgba(0, 0, 0, 0.5), 0 1px 2px -1px rgba(0, 0, 0, 0.3)",
        // md - hovering cards
        "0 4px 12px -2px rgba(0, 0, 0, 0.6), 0 2px 6px -2px rgba(0, 0, 0, 0.4)",
        // lg - panels and modals
        "0 8px 20px -4px rgba(0, 0, 0, 0.7), 0 4px 12px -2px rgba(0, 0, 0, 0.5)",
        // xl - floating elements
        "0 12px 32px -8px rgba(0, 0, 0, 0.75), 0 6px 16px -4px rgba(0, 0, 0, 0.55)",
        // 2xl - modals and overlays
        "0 16px 48px -12px rgba(0, 0, 0, 0.8), 0 8px 24px -6px rgba(0, 0, 0, 0.6)",
        // 3xl - maximum elevation
        "0 24px 64px -16px rgba(0, 0, 0, 0.85), 0 12px 32px -8px rgba(0, 0, 0, 0.65)",
        // Repeat for MUI's 24 shadow requirement
        "0 8px 20px -4px rgba(0, 0, 0, 0.7), 0 4px 12px -2px rgba(0, 0, 0, 0.5)",
        "0 12px 32px -8px rgba(0, 0, 0, 0.75), 0 6px 16px -4px rgba(0, 0, 0, 0.55)",
        "0 16px 48px -12px rgba(0, 0, 0, 0.8), 0 8px 24px -6px rgba(0, 0, 0, 0.6)",
        "0 24px 64px -16px rgba(0, 0, 0, 0.85), 0 12px 32px -8px rgba(0, 0, 0, 0.65)",
        "0 12px 32px -8px rgba(0, 0, 0, 0.75), 0 6px 16px -4px rgba(0, 0, 0, 0.55)",
        "0 16px 48px -12px rgba(0, 0, 0, 0.8), 0 8px 24px -6px rgba(0, 0, 0, 0.6)",
        "0 24px 64px -16px rgba(0, 0, 0, 0.85), 0 12px 32px -8px rgba(0, 0, 0, 0.65)",
        "0 12px 32px -8px rgba(0, 0, 0, 0.75), 0 6px 16px -4px rgba(0, 0, 0, 0.55)",
        "0 16px 48px -12px rgba(0, 0, 0, 0.8), 0 8px 24px -6px rgba(0, 0, 0, 0.6)",
        "0 24px 64px -16px rgba(0, 0, 0, 0.85), 0 12px 32px -8px rgba(0, 0, 0, 0.65)",
        "0 12px 32px -8px rgba(0, 0, 0, 0.75), 0 6px 16px -4px rgba(0, 0, 0, 0.55)",
        "0 16px 48px -12px rgba(0, 0, 0, 0.8), 0 8px 24px -6px rgba(0, 0, 0, 0.6)",
        "0 24px 64px -16px rgba(0, 0, 0, 0.85), 0 12px 32px -8px rgba(0, 0, 0, 0.65)",
        "0 12px 32px -8px rgba(0, 0, 0, 0.75), 0 6px 16px -4px rgba(0, 0, 0, 0.55)",
        "0 16px 48px -12px rgba(0, 0, 0, 0.8), 0 8px 24px -6px rgba(0, 0, 0, 0.6)",
        "0 24px 64px -16px rgba(0, 0, 0, 0.85), 0 12px 32px -8px rgba(0, 0, 0, 0.65)",
      ],
  components: {
    MuiCssBaseline: {
      styleOverrides: (theme) => `
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&display=swap');

        * {
          cursor: default;
        }

        body {
          background-color: ${theme.palette.background.default};
          color: ${theme.palette.text.primary};
          scrollbar-color: ${theme.palette.mode === 'light' ? '#cbd5e1 #f1f5f9' : '#475569 #1e293b'};
          cursor: default;
        }

        body::-webkit-scrollbar {
          width: 12px;
          height: 12px;
        }

        body::-webkit-scrollbar-thumb {
          background: ${theme.palette.mode === 'light' ? '#cbd5e1' : '#475569'};
          border-radius: 6px;
          border: 3px solid ${theme.palette.background.default};
        }

        body::-webkit-scrollbar-track {
          background-color: ${theme.palette.mode === 'light' ? '#f1f5f9' : '#1e293b'};
        }

        ::selection {
          background-color: ${theme.palette.mode === 'light' ? '#eef2ff' : '#312e81'};
          color: ${theme.palette.primary.main};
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
        root: ({ theme }) => ({
          backgroundImage: "none",
          backgroundColor: theme.palette.background.paper,
          border: `1.5px solid ${theme.palette.divider}`,
          borderRadius: 10,
        }),
      },
    },
    MuiButton: {
      styleOverrides: {
        root: ({ theme }) => ({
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
        }),
        contained: ({ theme }) => ({
          boxShadow: theme.palette.mode === 'light'
            ? "0 2px 8px -2px rgba(15, 23, 42, 0.15)"
            : "0 2px 8px -2px rgba(0, 0, 0, 0.4)",
          "&:hover": {
            boxShadow: theme.palette.mode === 'light'
              ? "0 4px 12px -2px rgba(15, 23, 42, 0.2)"
              : "0 4px 12px -2px rgba(0, 0, 0, 0.5)",
            transform: "translateY(-1px)",
          },
          "&:active": {
            boxShadow: theme.palette.mode === 'light'
              ? "0 1px 4px 0 rgba(15, 23, 42, 0.12)"
              : "0 1px 4px 0 rgba(0, 0, 0, 0.3)",
            transform: "translateY(0) scale(0.97)",
          },
        }),
        outlined: ({ theme }) => ({
          borderWidth: "1.5px",
          "&:hover": {
            borderWidth: "1.5px",
            backgroundColor: theme.palette.mode === 'light'
              ? "rgba(79, 70, 229, 0.04)"
              : "rgba(99, 102, 241, 0.08)",
          },
        }),
        text: ({ theme }) => ({
          "&:hover": {
            backgroundColor: theme.palette.mode === 'light'
              ? "rgba(79, 70, 229, 0.06)"
              : "rgba(99, 102, 241, 0.1)",
          },
        }),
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
        root: ({ theme }) => ({
          "& .MuiOutlinedInput-root": {
            backgroundColor: theme.palette.background.paper,
            borderRadius: 10,
            "& fieldset": {
              borderColor: theme.palette.divider,
              borderWidth: 1.5,
              transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
            },
            "&:hover fieldset": {
              borderColor: theme.palette.mode === 'light' ? '#cbd5e1' : '#475569',
              boxShadow: theme.palette.mode === 'light'
                ? "0 0 0 3px rgba(79, 70, 229, 0.05)"
                : "0 0 0 3px rgba(99, 102, 241, 0.1)",
            },
            "&.Mui-focused fieldset": {
              borderColor: theme.palette.primary.main,
              borderWidth: 2,
              boxShadow: theme.palette.mode === 'light'
                ? "0 0 0 3px rgba(79, 70, 229, 0.1), 0 2px 8px -2px rgba(79, 70, 229, 0.2)"
                : "0 0 0 3px rgba(99, 102, 241, 0.15), 0 2px 8px -2px rgba(99, 102, 241, 0.3)",
            },
            "&.Mui-error fieldset": {
              borderColor: theme.palette.error.main,
            },
          },
          "& .MuiInputBase-input": {
            color: theme.palette.text.primary,
            fontSize: "0.9375rem",
            padding: "12px 14px",
            "&::placeholder": {
              color: theme.palette.text.tertiary,
              opacity: 1,
            },
          },
          "& .MuiInputLabel-root": {
            color: theme.palette.text.secondary,
            fontSize: "0.9375rem",
            fontWeight: 500,
            "&.Mui-focused": {
              color: theme.palette.primary.main,
              fontWeight: 600,
            },
            "&.Mui-error": {
              color: theme.palette.error.main,
            },
          },
        }),
      },
    },
    MuiSelect: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: 10,
          "&:hover": {
            "& .MuiOutlinedInput-notchedOutline": {
              boxShadow: theme.palette.mode === 'light'
                ? "0 0 0 3px rgba(79, 70, 229, 0.05)"
                : "0 0 0 3px rgba(99, 102, 241, 0.1)",
            },
          },
        }),
        icon: ({ theme }) => ({
          color: theme.palette.text.secondary,
          transition: "transform 0.2s ease",
        }),
        iconOpen: {
          transform: "rotate(180deg)",
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: ({ theme }) => ({
          borderRadius: 10,
          marginTop: 8,
          boxShadow: theme.palette.mode === 'light'
            ? "0 12px 32px -8px rgba(15, 23, 42, 0.18), 0 4px 16px -4px rgba(15, 23, 42, 0.12), 0 0 0 1px rgba(15, 23, 42, 0.05)"
            : "0 12px 32px -8px rgba(0, 0, 0, 0.6), 0 4px 16px -4px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(255, 255, 255, 0.05)",
          border: `1.5px solid ${theme.palette.divider}`,
        }),
        list: {
          padding: "8px",
        },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: 8,
          padding: "10px 14px",
          fontSize: "0.9375rem",
          transition: "all 0.15s cubic-bezier(0.4, 0, 0.2, 1)",
          "&:hover": {
            backgroundColor: theme.palette.mode === 'light' ? "#eef2ff" : "#312e81",
            color: theme.palette.primary.main,
          },
          "&.Mui-selected": {
            backgroundColor: theme.palette.mode === 'light' ? "#eef2ff" : "#312e81",
            color: theme.palette.primary.main,
            fontWeight: 600,
            "&:hover": {
              backgroundColor: theme.palette.mode === 'light' ? "#e0e7ff" : "#3730a3",
            },
          },
        }),
      },
    },
    MuiCard: {
      styleOverrides: {
        root: ({ theme }) => ({
          backgroundColor: theme.palette.background.paper,
          border: `1.5px solid ${theme.palette.divider}`,
          borderRadius: 12,
          boxShadow: theme.palette.mode === 'light'
            ? "0 2px 4px -1px rgba(15, 23, 42, 0.08), 0 1px 2px -1px rgba(15, 23, 42, 0.04)"
            : "0 2px 4px -1px rgba(0, 0, 0, 0.5), 0 1px 2px -1px rgba(0, 0, 0, 0.3)",
        }),
      },
    },
  },
});

// Export default light theme for backward compatibility
export default createAppTheme('light');
