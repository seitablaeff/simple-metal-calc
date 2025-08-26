import Drawer from '@mui/material/Drawer';
import Toolbar from '@mui/material/Toolbar';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import AddGroupButton from './buttons/AddGroupButton';
import GroupList from './lists/GroupList';
import SubgroupList from './lists/SubgroupList';
import useMainStore from '../store/store';
import AppBarCard from './AppBarCard';

export default function AppLayout() {
  const drawerWidth = useMainStore((state) => state.drawerWidth);

  return (
    <Box sx={{ display: 'flex', height: '100vh', bgcolor: 'background.default' }}>
      {/* AppBar */}
      <AppBarCard />

      {/* Левое меню с улучшенным дизайном */}
      <Drawer
        variant="permanent"
        anchor="left"
        sx={{
          width: drawerWidth,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            background: (theme) => `linear-gradient(180deg, ${theme.palette.background.paper} 0%, ${theme.palette.background.default} 100%)`,
            borderRight: 'none',
            boxShadow: (theme) => `4px 0 20px ${theme.palette.common.black}0a`,
            position: 'relative',
            overflow: 'hidden',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              right: 0,
              width: 1,
              height: '100%',
              background: (theme) => `linear-gradient(180deg, transparent 0%, ${theme.palette.divider} 50%, transparent 100%)`,
            },
          },
        }}
      >
        <Toolbar 
          sx={{ 
            minHeight: 64,
            px: 3,
            background: (theme) => `linear-gradient(135deg, ${theme.palette.primary.main}15 0%, ${theme.palette.primary.light}10 100%)`,
            borderBottom: 1,
            borderColor: 'divider',
          }}
        >
          <Typography 
            variant="h6" 
            noWrap
            sx={{
              fontWeight: 700,
              color: 'primary.main',
              letterSpacing: '-0.025em',
            }}
          >
            Группы
          </Typography>
        </Toolbar>
        <Box sx={{ p: 2 }}>
          <AddGroupButton />
        </Box>
        <GroupList />
      </Drawer>

      {/* Основное содержимое с улучшенным фоном */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 2, sm: 3, md: 4 },
          bgcolor: 'background.default',
          color: 'text.primary',
          position: 'relative',
          overflow: 'auto',
          background: (theme) => `radial-gradient(circle at top right, ${theme.palette.primary.main}05 0%, transparent 50%)`,
        }}
      >
        <Toolbar />

        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: { xs: 2, sm: 3 },
            justifyContent: 'center', // Центрируем подгруппы
            width: '100%',
            maxWidth: '100%',
            mx: 'auto',
            pt: 1,
          }}
        >
          <SubgroupList />
        </Box>
      </Box>
    </Box>
  );
}