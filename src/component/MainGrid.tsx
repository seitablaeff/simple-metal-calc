import Drawer from '@mui/material/Drawer';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import CalculationList from './CalculationList';
import CalculationForm from './CalculationForm';
import AddSubgroupButton from './Buttons/addSubgroup';
import { initialData } from '../initialData';
import { Button, TextField } from '@mui/material';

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
                <List>
                    {['11.08.2025', '12.08.2025', '13.08.2025'].map((text) => (
                        <ListItem key={text} disablePadding>
                            <ListItemButton>
                                <ListItemText primary={text} />
                            </ListItemButton>
                        </ListItem>
                    ))}
                </List>
            </Drawer>

            {/* Основной контент */}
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
                    {initialData.map((item, index) => (
                        <Box key={index} sx={{ width: 'calc(25% - 8px)' }}>
                            <CalculationForm />
                        </Box>
                    ))}
                    <Box sx={{ width: 'calc(25% - 8px)' }}>
                        {/* <Button fullWidth onClick={handleAdd}>
                            Добавить
                        </Button> */}
                        <AddSubgroupButton />
                    </Box>
                </Box>
                {/* <CalculationForm />
                <AddSubgroupButton /> */}

                {/* Плавающий CalculationList в правом нижнем углу */}
                <Box
                    sx={{
                        position: 'absolute',
                        bottom: 16,
                        right: 16,
                        width: 300,     // ширина
                        maxHeight: 400, // максимальная высота
                        overflow: 'auto', // включить скролл при переполнении
                        bgcolor: 'background.paper',
                        borderRadius: 1,
                        boxShadow: 3,   // тень
                        zIndex: 10,     // поверх других элементов
                        p: 1,
                    }}
                >
                    <Typography variant="subtitle2" sx={{ pl: 1, pt: 0.5 }}>
                        История вычислений
                    </Typography>
                    <CalculationList />
                </Box>
            </Box>
        </Box>
    );
}