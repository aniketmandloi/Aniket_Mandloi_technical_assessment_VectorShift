import { IconButton, Tooltip } from '@mui/material';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import { useTheme } from '../contexts/ThemeContext';

/**
 * Theme toggle button component
 * Switches between light and dark modes with smooth animation
 */
export const ThemeToggleButton = () => {
  const { mode, toggleTheme } = useTheme();

  return (
    <Tooltip title={`Switch to ${mode === 'light' ? 'dark' : 'light'} mode`}>
      <IconButton
        onClick={toggleTheme}
        sx={{
          color: (theme) => theme.palette.text.secondary,
          borderRadius: 2,
          transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
          '&:hover': {
            backgroundColor: (theme) => theme.palette.mode === 'light'
              ? '#f8fafc'
              : '#334155',
          },
          '& svg': {
            transform: 'rotate(0deg)',
            transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
          },
          '&:hover svg': {
            transform: 'rotate(180deg)',
          },
        }}
      >
        {mode === 'light' ? <LightModeIcon /> : <DarkModeIcon />}
      </IconButton>
    </Tooltip>
  );
};
