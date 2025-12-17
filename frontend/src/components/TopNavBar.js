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
        backgroundColor: "#ffffff",
        borderBottom: "1px solid #e5e7eb",
        color: "#111827",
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
                color: "#6b7280",
                fontSize: "0.875rem",
                "&:hover": {
                  color: "#2563eb",
                },
              }}
            >
              Workflows
            </Link>
            <Typography
              sx={{
                color: "#111827",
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
              fontWeight: 600,
              fontSize: "1.125rem",
              color: "#111827",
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
              "& .MuiTab-root": {
                minHeight: "auto",
                py: 1.5,
                px: 2,
                textTransform: "none",
                fontSize: "0.875rem",
                fontWeight: 500,
                color: "#6b7280",
                "&.Mui-selected": {
                  color: "#111827",
                },
              },
              "& .MuiTabs-indicator": {
                backgroundColor: "#2563eb",
                height: 2,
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
              color: "#374151",
              borderColor: "#d1d5db",
              "&:hover": {
                borderColor: "#9ca3af",
                backgroundColor: "#f9fafb",
              },
            }}
          >
            Exit
          </Button>
          <Button
            variant="contained"
            color="secondary"
            sx={{
              fontWeight: 600,
            }}
          >
            Save
          </Button>
          <Button
            variant="outlined"
            disabled
            sx={{
              color: "#9ca3af",
              borderColor: "#e5e7eb",
            }}
          >
            Draft
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};
