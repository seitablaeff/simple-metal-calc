import React from 'react';
import ReactDOM from 'react-dom/client';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import App from './App';

const theme = createTheme({
    palette: {
        mode: 'light',
        primary: {
            main: '#6366f1', // Индиго
            light: '#818cf8',
            dark: '#4f46e5',
        },
        secondary: {
            main: '#f59e0b', // Янтарный
            light: '#fbbf24',
            dark: '#d97706',
        },
        background: {
            default: '#fafafa',
            paper: '#ffffff',
        },
        text: {
            primary: '#1f2937',
            secondary: '#6b7280',
        },
        divider: '#e5e7eb',
    },
    typography: {
        fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
        h6: {
            fontWeight: 600,
            letterSpacing: '-0.025em',
        },
        body1: {
            lineHeight: 1.6,
        },
        body2: {
            lineHeight: 1.5,
        },
    },
    shape: {
        borderRadius: 12,
    },
    shadows: [
        'none',
        '0px 1px 2px rgba(0, 0, 0, 0.05)',
        '0px 1px 3px rgba(0, 0, 0, 0.1), 0px 1px 2px rgba(0, 0, 0, 0.06)',
        '0px 4px 6px rgba(0, 0, 0, 0.05), 0px 2px 4px rgba(0, 0, 0, 0.06)',
        '0px 10px 15px rgba(0, 0, 0, 0.1), 0px 4px 6px rgba(0, 0, 0, 0.05)',
        '0px 20px 25px rgba(0, 0, 0, 0.1), 0px 10px 10px rgba(0, 0, 0, 0.04)',
        '0px 25px 50px rgba(0, 0, 0, 0.15)',
        '0px 25px 50px rgba(0, 0, 0, 0.15)',
        '0px 25px 50px rgba(0, 0, 0, 0.15)',
        '0px 25px 50px rgba(0, 0, 0, 0.15)',
        '0px 25px 50px rgba(0, 0, 0, 0.15)',
        '0px 25px 50px rgba(0, 0, 0, 0.15)',
        '0px 25px 50px rgba(0, 0, 0, 0.15)',
        '0px 25px 50px rgba(0, 0, 0, 0.15)',
        '0px 25px 50px rgba(0, 0, 0, 0.15)',
        '0px 25px 50px rgba(0, 0, 0, 0.15)',
        '0px 25px 50px rgba(0, 0, 0, 0.15)',
        '0px 25px 50px rgba(0, 0, 0, 0.15)',
        '0px 25px 50px rgba(0, 0, 0, 0.15)',
        '0px 25px 50px rgba(0, 0, 0, 0.15)',
        '0px 25px 50px rgba(0, 0, 0, 0.15)',
        '0px 25px 50px rgba(0, 0, 0, 0.15)',
        '0px 25px 50px rgba(0, 0, 0, 0.15)',
        '0px 25px 50px rgba(0, 0, 0, 0.15)',
        '0px 25px 50px rgba(0, 0, 0, 0.15)',
        '0px 25px 50px rgba(0, 0, 0, 0.15)',
        '0px 25px 50px rgba(0, 0, 0, 0.15)',
        '0px 25px 50px rgba(0, 0, 0, 0.15)',
        '0px 25px 50px rgba(0, 0, 0, 0.15)',
    ],
    components: {
        MuiPaper: {
            styleOverrides: {
                root: {
                    backgroundImage: 'none',
                },
            },
        },
        MuiAppBar: {
            styleOverrides: {
                root: {
                    backgroundImage: 'none',
                },
            },
        },
    },
});

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <App />
        </ThemeProvider>
    </React.StrictMode>
);