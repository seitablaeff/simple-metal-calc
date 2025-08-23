import Drawer from '@mui/material/Drawer';
import Toolbar from '@mui/material/Toolbar';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import AddGroupButton from './buttons/AddGroupButton';
import GroupList from './lists/GroupList';
import SubgroupList from './lists/SubgroupList';
import useMainStore from '../store/store';
import AppBarCard from './AppBarCard';

// interface Subgroup {
//     id: string,
//     groupId: string,
//     title: string
// }

export default function AppLayout() {
    const drawerWidth = useMainStore((state) => state.drawerWidth);
    
    return (
        <Box sx={{ display: 'flex', height: '100vh', backgroundColor: 'background.default' }}>
            {/* AppBar */}
            <AppBarCard/>

            {/* TODO FE создать отдельный компонент для Drawer и левого меню */}
            <Drawer
                variant="permanent"
                anchor="left"
                sx={{
                    width: drawerWidth,
                    '& .MuiDrawer-paper': { 
                        width: drawerWidth,
                        backgroundColor: 'background.paper',
                        borderRight: '1px solid',
                        borderColor: 'divider',
                        boxShadow: 2,
                        '@media (max-width: 768px)': {
                            width: { xs: '100%', sm: drawerWidth },
                        }
                    },
                    '@media (max-width: 768px)': {
                        width: { xs: '100%', sm: drawerWidth },
                    }
                }}
            >
                <Toolbar sx={{ 
                    backgroundColor: 'primary.main', 
                    color: 'white',
                    '& .MuiTypography-root': {
                        fontWeight: 600,
                    }
                }}>
                    <Typography variant="h6">Группы</Typography>
                </Toolbar>
                
                <Box sx={{ p: { xs: 1, sm: 2 } }}>
                    {/* кнопка Добавить группу */}
                    <AddGroupButton />
                    
                    {/* Список всех групп */}
                    <Box sx={{ mt: { xs: 2, sm: 3 } }}>
                        <GroupList />
                    </Box>
                </Box>
            </Drawer>

            {/* Основное меню */}
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    p: { xs: 2, sm: 3, md: 4 },
                    position: 'relative',
                    overflow: 'auto',
                    backgroundColor: 'background.default',
                    backgroundImage: 'linear-gradient(135deg, rgba(59, 130, 246, 0.05) 0%, rgba(139, 92, 246, 0.05) 100%)',
                }}
            >
                <Toolbar />

                <Box sx={{ 
                    display: 'flex', 
                    flexDirection: 'column',
                    gap: { xs: 2, sm: 3 }, 
                    width: '100%',
                    maxWidth: '100%',
                }}>
                    {/* Заголовок секции */}
                    <Box sx={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center',
                        mb: { xs: 1, sm: 2 }
                    }}>
                        <Typography 
                            variant="h4" 
                            sx={{ 
                                fontWeight: 700,
                                color: 'text.primary',
                                background: 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                                backgroundClip: 'text',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                fontSize: { xs: '1.5rem', sm: '2rem', md: '2.125rem' },
                            }}
                        >
                            Вычисления
                        </Typography>
                    </Box>

                    {/* Бокс для подгрупп */}
                    {/* <Box sx={{ width: 'calc(33% - 8px)', minWidth: 300 }}>
                        <DefaultSubgroupItem />
                    </Box> */}

                    <SubgroupList/>
                </Box>
            </Box>
        </Box>
    );
}