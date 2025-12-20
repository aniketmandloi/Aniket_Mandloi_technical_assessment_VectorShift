import {
  Box,
  Paper,
  Typography,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Chip,
} from "@mui/material";
import AccountTreeIcon from "@mui/icons-material/AccountTree";
import CallSplitIcon from "@mui/icons-material/CallSplit";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import SendIcon from "@mui/icons-material/Send";
import FormatListBulletedIcon from "@mui/icons-material/FormatListBulleted";
import PersonIcon from "@mui/icons-material/Person";
import NotificationsIcon from "@mui/icons-material/Notifications";

export const RightBuildPanel = () => {
  const rules = [
    {
      id: 1,
      name: "True / false branch",
      icon: <CallSplitIcon />,
      active: true,
    },
    {
      id: 2,
      name: "Multi-split branch",
      icon: <AccountTreeIcon />,
      active: false,
    },
    { id: 3, name: "Delay", icon: <AccessTimeIcon />, active: false },
    { id: 4, name: "Exit", icon: <ExitToAppIcon />, active: false },
  ];

  const actions = [
    { id: 1, name: "Manage Sequences", icon: <SendIcon />, active: true },
    {
      id: 2,
      name: "Manage lists",
      icon: <FormatListBulletedIcon />,
      active: false,
    },
    { id: 3, name: "Manage deals", icon: <AccountTreeIcon />, active: false },
    { id: 4, name: "Run AI prompt", icon: <PersonIcon />, active: false },
    { id: 5, name: "Enrich data", icon: <PersonIcon />, active: false },
    { id: 6, name: "Assign manual tasks", icon: <PersonIcon />, active: false },
    {
      id: 7,
      name: "Update contact/account",
      icon: <PersonIcon />,
      active: false,
    },
    {
      id: 8,
      name: "Send Notifications",
      icon: <NotificationsIcon />,
      active: false,
    },
  ];

  return (
    <Paper
      elevation={0}
      sx={{
        width: 320,
        flexShrink: 0,
        display: "flex",
        flexDirection: "column",
        borderRadius: 0,
        borderLeft: "1.5px solid #e2e8f0",
        overflow: "auto",

        // Subtle gradient background
        background: "linear-gradient(180deg, #fafafa 0%, #f8fafc 100%)",

        // Custom scrollbar styling
        "&::-webkit-scrollbar": {
          width: 8,
        },
        "&::-webkit-scrollbar-track": {
          backgroundColor: "transparent",
        },
        "&::-webkit-scrollbar-thumb": {
          backgroundColor: "#cbd5e1",
          borderRadius: 4,
          "&:hover": {
            backgroundColor: "#94a3b8",
          },
        },
      }}
    >
      {/* Header with elevation */}
      <Box
        sx={{
          p: 3,
          borderBottom: "1.5px solid #e2e8f0",

          // Subtle gradient
          background: "linear-gradient(180deg, #ffffff 0%, #fafafa 100%)",

          // Subtle shadow for elevation
          boxShadow: "0 2px 8px -2px rgba(15, 23, 42, 0.06)",

          // Sticky header
          position: "sticky",
          top: 0,
          zIndex: 10,
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            fontSize: "1.125rem",
            color: "#0f172a",
            letterSpacing: "-0.01em",
          }}
        >
          Build
        </Typography>
        <Typography
          variant="caption"
          sx={{
            color: "#64748b",
            display: "block",
            mt: 0.75,
            fontSize: "0.8125rem",
          }}
        >
          Drag blocks into the workflow
        </Typography>
      </Box>

      {/* Rules Section */}
      <Box sx={{ p: 2 }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            mb: 1.5,
          }}
        >
          <Typography
            variant="subtitle2"
            sx={{
              fontWeight: 600,
              color: "#64748b",
              fontSize: "0.75rem",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            Rules
          </Typography>
          <Chip
            label="New"
            size="small"
            sx={{
              height: 18,
              fontSize: "0.625rem",
              fontWeight: 600,
              backgroundColor: "#eef2ff",
              color: "#4f46e5",
            }}
          />
        </Box>
        <List dense disablePadding>
          {rules.map((rule) => (
            <ListItem
              key={rule.id}
              sx={{
                px: 2.5,
                py: 2,
                mb: 1,
                borderRadius: 2.5,

                // Gradient background
                background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",

                border: "1.5px solid #e2e8f0",

                cursor: "grab",

                // Multi-layer shadow
                boxShadow: `
                  0 1px 3px 0 rgba(15, 23, 42, 0.06),
                  0 0 0 1px rgba(15, 23, 42, 0.02)
                `,

                transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",

                "&:hover": {
                  borderColor: "#4f46e5",
                  background: "linear-gradient(135deg, #eef2ff 0%, #ffffff 100%)",
                  boxShadow: `
                    0 4px 12px -2px rgba(79, 70, 229, 0.15),
                    0 2px 6px -2px rgba(79, 70, 229, 0.1)
                  `,
                  transform: "translateX(4px)",
                },

                "&:active": {
                  cursor: "grabbing",
                  transform: "scale(0.98) translateX(2px)",
                  boxShadow: "0 1px 4px 0 rgba(15, 23, 42, 0.08)",
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 36, color: "#64748b" }}>
                {rule.icon}
              </ListItemIcon>
              <ListItemText
                primary={rule.name}
                primaryTypographyProps={{
                  fontSize: "0.9375rem",
                  fontWeight: 600,
                  color: "#0f172a",
                  letterSpacing: "-0.005em",
                }}
              />
            </ListItem>
          ))}
        </List>
      </Box>

      <Divider sx={{ borderColor: "#e2e8f0" }} />

      {/* Actions Section */}
      <Box sx={{ p: 2 }}>
        <Typography
          variant="subtitle2"
          sx={{
            mb: 1.5,
            fontWeight: 600,
            color: "#64748b",
            fontSize: "0.75rem",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          Actions
        </Typography>
        <List dense disablePadding>
          {actions.map((action) => (
            <ListItem
              key={action.id}
              sx={{
                px: 2.5,
                py: 2,
                mb: 1,
                borderRadius: 2.5,

                // Gradient background
                background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",

                border: "1.5px solid #e2e8f0",

                cursor: "grab",

                // Multi-layer shadow
                boxShadow: `
                  0 1px 3px 0 rgba(15, 23, 42, 0.06),
                  0 0 0 1px rgba(15, 23, 42, 0.02)
                `,

                transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",

                "&:hover": {
                  borderColor: "#4f46e5",
                  background: "linear-gradient(135deg, #eef2ff 0%, #ffffff 100%)",
                  boxShadow: `
                    0 4px 12px -2px rgba(79, 70, 229, 0.15),
                    0 2px 6px -2px rgba(79, 70, 229, 0.1)
                  `,
                  transform: "translateX(4px)",
                },

                "&:active": {
                  cursor: "grabbing",
                  transform: "scale(0.98) translateX(2px)",
                  boxShadow: "0 1px 4px 0 rgba(15, 23, 42, 0.08)",
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 36, color: "#64748b" }}>
                {action.icon}
              </ListItemIcon>
              <ListItemText
                primary={action.name}
                primaryTypographyProps={{
                  fontSize: "0.9375rem",
                  fontWeight: 600,
                  color: "#0f172a",
                  letterSpacing: "-0.005em",
                }}
              />
            </ListItem>
          ))}
        </List>
      </Box>
    </Paper>
  );
};
