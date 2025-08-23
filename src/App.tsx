import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import AppLayout from './component/AppLayout';
import useMainStore from './store/store';
import { useEffect, useState } from 'react';

function App() {
  const loadCalculations = useMainStore((state) => state.loadCalculations);
  const loadGroups = useMainStore((state) => state.loadGroups);
  
  // Определяем предпочтение пользователя по темной теме
  const [prefersDarkMode, setPrefersDarkMode] = useState(
    window.matchMedia('(prefers-color-scheme: dark)').matches
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => setPrefersDarkMode(e.matches);
    
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Создаем кастомную тему с поддержкой светлой и темной темы
  const theme = createTheme({
    palette: {
      mode: prefersDarkMode ? 'dark' : 'light',
      primary: {
        main: '#3b82f6',
        light: '#60a5fa',
        dark: '#1d4ed8',
      },
      secondary: {
        main: '#8b5cf6',
        light: '#a78bfa',
        dark: '#7c3aed',
      },
      background: {
        default: prefersDarkMode ? '#0f172a' : '#f8fafc',
        paper: prefersDarkMode ? 'rgba(30, 41, 59, 0.95)' : 'rgba(255, 255, 255, 0.95)',
      },
      text: {
        primary: prefersDarkMode ? '#f1f5f9' : '#1e293b',
        secondary: prefersDarkMode ? '#94a3b8' : '#64748b',
      },
      divider: prefersDarkMode ? '#334155' : '#e2e8f0',
    },
    shape: {
      borderRadius: 12,
    },
    typography: {
      fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
      h6: {
        fontWeight: 600,
      },
      body1: {
        fontWeight: 500,
      },
      body2: {
        fontWeight: 500,
      },
    },
    components: {
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundImage: 'none',
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            textTransform: 'none',
            fontWeight: 600,
            borderRadius: 12,
          },
        },
      },
      MuiTextField: {
        styleOverrides: {
          root: {
            '& .MuiOutlinedInput-root': {
              borderRadius: 12,
            },
          },
        },
      },
      MuiDrawer: {
        styleOverrides: {
          paper: {
            backgroundColor: prefersDarkMode ? 'rgba(30, 41, 59, 0.95)' : 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundColor: prefersDarkMode ? 'rgba(30, 41, 59, 0.95)' : 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
          },
        },
      },
    },
  });

  useEffect(() => {
    loadCalculations();
    loadGroups();
  }, [loadCalculations, loadGroups]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppLayout />
      {/* <DevPage/> */}
    </ThemeProvider>
  );
}

export default App;
