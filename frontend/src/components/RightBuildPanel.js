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
        borderLeft: "1px solid #e5e7eb",
        overflow: "auto",
        backgroundColor: "#fafafa",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          p: 2.5,
          borderBottom: "1px solid #e5e7eb",
          backgroundColor: "#ffffff",
        }}
      >
        <Typography
          variant="h6"
          sx={{
            fontWeight: 600,
            fontSize: "1rem",
            color: "#111827",
          }}
        >
          Build
        </Typography>
        <Typography
          variant="caption"
          sx={{
            color: "#6b7280",
            display: "block",
            mt: 0.5,
          }}
        >
          Drag block into the workflow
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
              color: "#6b7280",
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
              backgroundColor: "#dbeafe",
              color: "#2563eb",
            }}
          />
        </Box>
        <List dense disablePadding>
          {rules.map((rule) => (
            <ListItem
              key={rule.id}
              sx={{
                px: 2,
                py: 1.5,
                bgcolor: "#ffffff",
                mb: 0.5,
                borderRadius: 1,
                border: "1px solid #e5e7eb",
                cursor: "grab",
                transition: "all 0.2s ease",
                "&:hover": {
                  borderColor: "#2563eb",
                  boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.1)",
                },
                "&:active": {
                  cursor: "grabbing",
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 36, color: "#6b7280" }}>
                {rule.icon}
              </ListItemIcon>
              <ListItemText
                primary={rule.name}
                primaryTypographyProps={{
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  color: "#111827",
                }}
              />
            </ListItem>
          ))}
        </List>
      </Box>

      <Divider sx={{ borderColor: "#e5e7eb" }} />

      {/* Actions Section */}
      <Box sx={{ p: 2 }}>
        <Typography
          variant="subtitle2"
          sx={{
            mb: 1.5,
            fontWeight: 600,
            color: "#6b7280",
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
                px: 2,
                py: 1.5,
                bgcolor: "#ffffff",
                mb: 0.5,
                borderRadius: 1,
                border: "1px solid #e5e7eb",
                cursor: "grab",
                transition: "all 0.2s ease",
                "&:hover": {
                  borderColor: "#2563eb",
                  boxShadow: "0 1px 3px 0 rgb(0 0 0 / 0.1)",
                },
                "&:active": {
                  cursor: "grabbing",
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 36, color: "#6b7280" }}>
                {action.icon}
              </ListItemIcon>
              <ListItemText
                primary={action.name}
                primaryTypographyProps={{
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  color: "#111827",
                }}
              />
            </ListItem>
          ))}
        </List>
      </Box>
    </Paper>
  );
};
