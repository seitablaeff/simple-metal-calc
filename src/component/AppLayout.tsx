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
    const drawerWidth= useMainStore((state) => state.drawerWidth);
    
    return (
        <Box sx={{ display: 'flex', height: '100vh' }}>
            {/* AppBar */}
            <AppBarCard/>

            {/* TODO FE создать отдельный компонент для Drawer и левого меню */}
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
                <AddGroupButton />
                {/* Список всех групп */}
                <GroupList />
            </Drawer>

            {/* Основное меню */}
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    p: 2,
                    position: 'relative',
                    overflow: 'auto',
                    bgcolor: "grey.200"
                }}
            >
                <Toolbar />

                <Box sx={{ 
                    display: 'flex', 
                    flexWrap: 'wrap', 
                    gap: 2, 
                    width: '100%',
                    minHeight: 'fit-content'
                }}>
                    {/* Бокс для подгрупп */}
                    {/* <Box sx={{ width: 'calc(33% - 8px)', minWidth: 300 }}>
                        <DefaultSubgroupItem />
                    </Box> */}

                    <SubgroupList/>
                </Box>
            </Box >
        </Box >
    );
}