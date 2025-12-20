import { Box, Paper } from "@mui/material";
import { PipelineToolbar } from "./toolbar";
import { PipelineUI } from "./ui";
import { SubmitButton } from "./submit";
import { TopNavBar } from "./components/TopNavBar";
import { RightBuildPanel } from "./components/RightBuildPanel";
import { BottomBrandingBar } from "./components/BottomBrandingBar";

const SIDEBAR_WIDTH = 280;

function App() {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100vh" }}>
      {/* Top Navigation Bar */}
      <TopNavBar />

      {/* Main Content Area - Three Column Layout */}
      <Box sx={{ display: "flex", flex: 1, minHeight: 0 }}>
        {/* Left Sidebar - Node Palette */}
        <Paper
          elevation={0}
          sx={{
            width: SIDEBAR_WIDTH,
            flexShrink: 0,
            display: "flex",
            flexDirection: "column",
            borderRadius: 0,
            borderRight: "1px solid",
            borderColor: "divider",
            overflowY: "auto",
            backgroundColor: (theme) => theme.palette.mode === 'light' ? "#fafafa" : "#1e293b",
          }}
        >
          <PipelineToolbar />
        </Paper>

        {/* Center - Canvas Area */}
        <Box
          sx={{
            flex: 1,
            minHeight: 0,
            display: "flex",
            flexDirection: "column",
            bgcolor: "background.default",
          }}
        >
          <PipelineUI />
          <SubmitButton />
        </Box>

        {/* Right Sidebar - Build Panel */}
        <RightBuildPanel />
      </Box>

      {/* Bottom Branding Bar */}
      <BottomBrandingBar />
    </Box>
  );
}

export default App;
