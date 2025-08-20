import Drawer from '@mui/material/Drawer';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { Button, Divider, IconButton, List, ListItemButton, ListItemIcon, ListItemText, Paper, styled } from '@mui/material';
import React from 'react';
import FolderIcon from '@mui/icons-material/Folder';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import CalculationItem from './CalculationItem';
import GroupList from './GroupList';

const drawerWidth = 220;

const SubgroupItem = styled(Paper)(({ theme }) => ({
    ...theme.typography.body2,
    textAlign: 'center',
    color: theme.palette.text.secondary,
}));

// interface Subgroup {
//     id: string,
//     groupId: string,
//     title: string
// }

const allSubgroups = [
    { id: "1", groupId: 1, title: "Заказ 1" },
    { id: "2", groupId: 1, title: "Заказ 2" },
    { id: "3", groupId: 1, title: "Заказ 3" },
    { id: "4", groupId: 2, title: "Заказ 4" },
    { id: "5", groupId: 1, title: "Заказ 5" },
    { id: "6", groupId: 1, title: "Заказ 6" },
]

// interface Group {
//     id: string,
//     title: string,
// }

const allGroups = [
    { id: "1", title: "Заказ 1" },
    { id: "2", title: "Заказ 2" },
    { id: "3", title: "Заказ 3" },
    { id: "4", title: "Заказ 4" },
    { id: "5", title: "Заказ 5" },
    { id: "6", title: "Заказ 6" },
]

// interface Calculation {
//     id: string,
//     subgroupId: string,
//     title: string,
//     expression: string,
//     result: number,
// }

const allCalculations = [
    { id: "1", subgroupId: 1, title: "Материал", expression: "1+1+1", result: 3 },
    { id: "2", subgroupId: 1, title: "Работа", expression: "2+2+2", result: 6 },
    { id: "3", subgroupId: 2, title: "Материал", expression: "3+3+3", result: 9 },
    { id: "4", subgroupId: 2, title: "Работа", expression: "4+4+4", result: 12 },
    { id: "5", subgroupId: 3, title: "Материал", expression: "5+5+5", result: 15 },
    { id: "6", subgroupId: 3, title: "Работа", expression: "6+6+6", result: 18 },
]

export default function AppLayout() {
    const [selectedIndex, setSelectedIndex] = React.useState(1);

    // переключение групп
    const handleListItemClick = (_event: React.MouseEvent, groupId: number) => {
        setSelectedIndex(groupId);
    };

    // добавление групп 
    function handleAdd(): void {
        // TODO обращение к дб - создание нового Group
        throw new Error('Function not implemented.');
    }

    function handleAddSubgroup(): void {
        throw new Error('Function not implemented.');
    }

    return (
        <Box sx={{ display: 'flex', height: '100vh' }}>
            {/* AppBar */}
            <AppBar
                position="fixed"
                sx={{
                    width: `calc(100% - ${drawerWidth}px)`,
                    ml: `${drawerWidth}px`,
                    backgroundColor: "white"
                }}
            >
                <Toolbar>
                    {/* Заголовок слева */}
                    <Typography variant="h6" color="black">
                        Калькулятор вложенных вычислений
                    </Typography>

                    {/* Этот Box займёт всё свободное пространство */}
                    <Box sx={{ flexGrow: 1 }} />

                    {/* Кнопка справа */}
                    <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={handleAddSubgroup}
                        sx={{
                            textTransform: 'none',
                            borderRadius: 1,
                        }}
                    >
                        Добавить подгруппу
                    </Button>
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

                {/* кнопка Добавить группу */}
                <Button
                    variant="contained"
                    fullWidth
                    startIcon={<AddIcon />}
                    onClick={handleAdd}
                    sx={{
                        textTransform: 'none', // чтобы текст не был ВСЕ ЗАГЛАВНЫЕ
                        borderRadius: 1,
                    }}
                >
                    Добавить группу
                </Button>

                {/* Список всех групп */}
                <GroupList />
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

                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, width: '100%' }}>
                    {/* Бокс для подгрупп */}
                    <Box sx={{ width: 'calc(33% - 8px)', minWidth: 300 }}>
                        {/* дефолтный элемент для списка подгрупп length < 1 */}
                        <SubgroupItem>
                            <Typography variant="h6" gutterBottom>Подгруппы</Typography>
                            <Typography variant="body2" color="text.secondary">
                                Пока нет подгрупп
                            </Typography>
                        </SubgroupItem>
                    </Box>

                    {/* Подгруппы */}
                    {allSubgroups.map((item) => (
                        <Box key={item.id} sx={{ width: 'calc(33% - 8px)', minWidth: 300 }}>
                            <SubgroupItem>
                                <Typography variant="h6">{item.title}</Typography>
                                <Divider sx={{ my: 1 }} />
                                Все вычисления
                                {allCalculations
                                    .filter(calc => calc.subgroupId === Number(item.id))
                                    .map((calc) => (
                                        <CalculationItem id={calc.id} title={calc.title} expression={calc.expression} result={calc.result} />
                                    ))}
                            </SubgroupItem>
                        </Box>
                    ))}
                </Box>
            </Box >
        </Box >
    );
}