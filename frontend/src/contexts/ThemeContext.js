import React, { createContext, useContext, useMemo, useCallback } from 'react';
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { createAppTheme } from '../theme';
import { useLocalStorage } from '../hooks/useLocalStorage';

// Create the theme context
const ThemeContext = createContext({
  mode: 'light',
  toggleTheme: () => {},
});

/**
 * Custom hook to consume the theme context
 * @returns {{ mode: string, toggleTheme: Function }}
 */
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeContextProvider');
  }
  return context;
};

/**
 * Determines initial theme based on priority:
 * 1. localStorage value (user preference)
 * 2. System preference (prefers-color-scheme)
 * 3. Default to 'light'
 */
const getInitialTheme = () => {
  // Check localStorage first
  const stored = localStorage.getItem('theme-mode');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      // If parsing fails, continue to system preference check
    }
  }

  // Check system preference
  if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }

  // Default to light
  return 'light';
};

/**
 * Theme context provider component
 * Manages theme mode state and provides MUI ThemeProvider
 */
export const ThemeContextProvider = ({ children }) => {
  const [mode, setMode] = useLocalStorage('theme-mode', getInitialTheme());

  // Toggle between light and dark modes
  const toggleTheme = useCallback(() => {
    setMode((prevMode) => (prevMode === 'light' ? 'dark' : 'light'));
  }, [setMode]);

  // Create the MUI theme based on current mode
  const theme = useMemo(() => createAppTheme(mode), [mode]);

  // Memoize the context value to prevent unnecessary re-renders
  const value = useMemo(() => ({ mode, toggleTheme }), [mode, toggleTheme]);

  return (
    <ThemeContext.Provider value={value}>
      <MuiThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </MuiThemeProvider>
    </ThemeContext.Provider>
  );
};
