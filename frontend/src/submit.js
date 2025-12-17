// submit.js
// Clean floating submit button

import { Button } from "@mui/material";
import { PlayArrow } from "@mui/icons-material";

export const SubmitButton = () => {
  return (
    <Button
      variant="contained"
      color="primary"
      size="large"
      startIcon={<PlayArrow />}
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
      }}
    >
      Run Pipeline
    </Button>
  );
};
