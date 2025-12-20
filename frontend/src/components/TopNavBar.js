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
        background: "linear-gradient(180deg, #ffffff 0%, #fafafa 100%)",
        backdropFilter: "blur(8px)",
        backgroundColor: "rgba(255, 255, 255, 0.9)",
        borderBottom: "1.5px solid #e2e8f0",
        boxShadow: "0 1px 3px 0 rgba(15, 23, 42, 0.04), 0 1px 2px 0 rgba(15, 23, 42, 0.02)",
        color: "#0f172a",
      }}
    >
      <Toolbar sx={{ minHeight: "64px", px: 3, gap: 3 }}>
        {/* Left: Breadcrumbs and Title */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
          <Breadcrumbs
            separator={
              <NavigateNextIcon fontSize="small" sx={{ color: "#9ca3af" }} />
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
                color: "#64748b",
                fontSize: "0.875rem",
                "&:hover": {
                  color: "#4f46e5",
                },
              }}
            >
              Workflows
            </Link>
            <Typography
              sx={{
                color: "#0f172a",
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
              color: "#0f172a",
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
                color: "#64748b",
                borderRadius: 2,
                transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                "&:hover": {
                  color: "#4f46e5",
                  backgroundColor: "#eef2ff",
                },
                "&.Mui-selected": {
                  color: "#4f46e5",
                  backgroundColor: "#eef2ff",
                  boxShadow: `
                    inset 0 2px 4px 0 rgba(79, 70, 229, 0.08),
                    0 1px 2px 0 rgba(79, 70, 229, 0.06)
                  `,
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
          <Button
            variant="outlined"
            sx={{
              color: "#64748b",
              borderColor: "#cbd5e1",
              "&:hover": {
                borderColor: "#94a3b8",
                backgroundColor: "#f8fafc",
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
              color: "#94a3b8",
              borderColor: "#e2e8f0",
            }}
          >
            Draft
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};
