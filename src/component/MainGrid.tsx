import Drawer from '@mui/material/Drawer';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

const drawerWidth = 220;

export default function MainGrid() {
    function handleAdd(): void {
        throw new Error('Function not implemented.');
    }

    return (
        <Box sx={{ display: 'flex', height: '100vh' }}>
            {/* AppBar */}
            <AppBar
                position="fixed"
                sx={{ width: `calc(100% - ${drawerWidth}px)`, ml: `${drawerWidth}px` }}
            >
                <Toolbar>
                    <Typography variant="h6">Калькулятор вложенных вычислений</Typography>
                </Toolbar>
            </AppBar>

            {/* Левое меню */}
            <Drawer
                variant="permanent"
                anchor="left"
                sx={{
                    width: drawerWidth,
                    '& .MuiDrawer-paper': { width: drawerWidth },
                }}
            >
                <Toolbar>
                    <Typography variant="h6">Группы</Typography>
                </Toolbar>
            </Drawer>

            {/* Основное меню */}
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    p: 3,
                    position: 'relative',
                    overflow: 'hidden',
                }}
            >
                <Toolbar />

                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, width: '100%' }}>
                    {/* Бокс для подгрупп */}
                    <Box sx={{ width: 'calc(25% - 8px)' }}>
                        Подгруппы
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}