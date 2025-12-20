import {
  AppBar,
  Toolbar,
  Box,
  Typography,
  Tabs,
  Tab,
  Button,
  Breadcrumbs,
  Link,
} from "@mui/material";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import { ThemeToggleButton } from "./ThemeToggleButton";

export const TopNavBar = () => {
  const currentDate = new Date();
  const formattedDate = currentDate.toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
  const formattedTime = currentDate.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        background: (theme) => theme.palette.mode === 'light'
          ? "linear-gradient(180deg, #ffffff 0%, #fafafa 100%)"
          : "linear-gradient(180deg, #1e293b 0%, #0f172a 100%)",
        backdropFilter: "blur(8px)",
        backgroundColor: (theme) => theme.palette.mode === 'light'
          ? "rgba(255, 255, 255, 0.9)"
          : "rgba(30, 41, 59, 0.9)",
        borderBottom: (theme) => `1.5px solid ${theme.palette.divider}`,
        boxShadow: (theme) => theme.palette.mode === 'light'
          ? "0 1px 3px 0 rgba(15, 23, 42, 0.04), 0 1px 2px 0 rgba(15, 23, 42, 0.02)"
          : "0 1px 3px 0 rgba(0, 0, 0, 0.3), 0 1px 2px 0 rgba(0, 0, 0, 0.2)",
        color: (theme) => theme.palette.text.primary,
      }}
    >
      <Toolbar sx={{ minHeight: "64px", px: 3, gap: 3 }}>
        {/* Left: Breadcrumbs and Title */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
          <Breadcrumbs
            separator={
              <NavigateNextIcon fontSize="small" sx={{ color: "text.tertiary" }} />
            }
            sx={{
              "& .MuiBreadcrumbs-separator": { mx: 0.5 },
            }}
          >
            <Link
              color="inherit"
              href="#"
              underline="hover"
              sx={{
                color: "text.secondary",
                fontSize: "0.875rem",
                "&:hover": {
                  color: "primary.main",
                },
              }}
            >
              Workflows
            </Link>
            <Typography
              sx={{
                color: "text.primary",
                fontSize: "0.875rem",
                fontWeight: 500,
              }}
            >
              New workflow
            </Typography>
          </Breadcrumbs>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              fontSize: "1.125rem",
              color: "text.primary",
              letterSpacing: "-0.01em",
            }}
          >
            New workflow - {formattedDate} {formattedTime}
          </Typography>
        </Box>

        {/* Center: Tabs */}
        <Box sx={{ flex: 1, display: "flex", justifyContent: "center" }}>
          <Tabs
            value={0}
            sx={{
              minHeight: "auto",
              "& .MuiTabs-flexContainer": {
                gap: 0.5,
              },
              "& .MuiTab-root": {
                minHeight: "auto",
                py: 1.25,
                px: 2.5,
                textTransform: "none",
                fontSize: "0.9375rem",
                fontWeight: 600,
                color: "text.secondary",
                borderRadius: 2,
                transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                "&:hover": {
                  color: "primary.main",
                  backgroundColor: (theme) => theme.palette.mode === 'light' ? "#eef2ff" : "#312e81",
                },
                "&.Mui-selected": {
                  color: "primary.main",
                  backgroundColor: (theme) => theme.palette.mode === 'light' ? "#eef2ff" : "#312e81",
                  boxShadow: (theme) => theme.palette.mode === 'light'
                    ? `inset 0 2px 4px 0 rgba(79, 70, 229, 0.08), 0 1px 2px 0 rgba(79, 70, 229, 0.06)`
                    : `inset 0 2px 4px 0 rgba(99, 102, 241, 0.15), 0 1px 2px 0 rgba(99, 102, 241, 0.1)`,
                },
              },
              "& .MuiTabs-indicator": {
                display: "none",
              },
            }}
          >
            <Tab label="Workflow" />
            <Tab label="Settings" />
          </Tabs>
        </Box>

        {/* Right: Action Buttons */}
        <Box sx={{ display: "flex", gap: 1.5 }}>
          <ThemeToggleButton />
          <Button
            variant="outlined"
            sx={{
              color: "text.secondary",
              borderColor: (theme) => theme.palette.mode === 'light' ? "#cbd5e1" : "#475569",
              "&:hover": {
                borderColor: "text.tertiary",
                backgroundColor: (theme) => theme.palette.mode === 'light' ? "#f8fafc" : "#334155",
              },
            }}
          >
            Exit
          </Button>
          <Button
            variant="contained"
            sx={{
              fontWeight: 700,
              px: 3,
              py: 1,
              background: "linear-gradient(135deg, #14b8a6 0%, #0d9488 100%)",
              boxShadow: `
                0 4px 12px -2px rgba(20, 184, 166, 0.35),
                0 2px 6px -2px rgba(20, 184, 166, 0.25),
                inset 0 1px 0 0 rgba(255, 255, 255, 0.2)
              `,
              transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
              "&:hover": {
                background: "linear-gradient(135deg, #0d9488 0%, #0f766e 100%)",
                boxShadow: `
                  0 6px 16px -4px rgba(20, 184, 166, 0.45),
                  0 4px 10px -2px rgba(20, 184, 166, 0.3),
                  inset 0 1px 0 0 rgba(255, 255, 255, 0.25)
                `,
                transform: "translateY(-1px)",
              },
              "&:active": {
                transform: "translateY(0)",
                boxShadow: `
                  0 2px 8px -2px rgba(20, 184, 166, 0.3),
                  inset 0 1px 0 0 rgba(255, 255, 255, 0.15)
                `,
              },
            }}
          >
            Save
          </Button>
          <Button
            variant="outlined"
            disabled
            sx={{
              color: "text.tertiary",
              borderColor: "divider",
            }}
          >
            Draft
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};
