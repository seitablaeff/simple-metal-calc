import { AppBar, Toolbar, Typography, Box, alpha, Chip } from "@mui/material";
import AddSubgroupButton from "./buttons/AddSubgroupButton";
import useMainStore from "../store/store";

function AppBarCard() {
  const drawerWidth = useMainStore((state) => state.drawerWidth);
  const selectedGroupId = useMainStore((state) => state.selectedGroupId);
  const groups = useMainStore((state) => state.groups);

  const selectedGroup = groups.find((group) => group.id === selectedGroupId);
  const selectedGroupTitle = selectedGroup ? selectedGroup.title : null;

  return (
    <AppBar
      position="fixed"
      sx={{
        width: `calc(100% - ${drawerWidth}px)`,
        ml: `${drawerWidth}px`,
        background: (theme) => `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.95)} 0%, ${alpha(theme.palette.primary.light, 0.9)} 100%)`,
        color: 'white',
        borderBottom: 'none',
        boxShadow: (theme) => `0 4px 20px ${alpha(theme.palette.primary.main, 0.15)}`,
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        '&:hover': {
          boxShadow: (theme) => `0 8px 30px ${alpha(theme.palette.primary.main, 0.2)}`,
        },
      }}
    >
      <Toolbar 
        variant="dense" 
        sx={{ 
          minHeight: 64,
          px: { xs: 2, sm: 3 },
        }}
      >
        {/* Заголовок с улучшенной типографикой */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography
            variant="h6"
            noWrap
            sx={{
              fontWeight: 700,
              fontSize: '1.25rem',
              color: 'white',
              textShadow: '0 1px 2px rgba(0,0,0,0.1)',
              letterSpacing: '-0.025em',
            }}
          >
            {selectedGroupTitle || 'Группа не выбрана'}
          </Typography>
          
          {/* Статусный чип */}
          {selectedGroupTitle ? (
            <Chip
              label="Активна"
              size="small"
              sx={{
                bgcolor: 'rgba(255,255,255,0.2)',
                color: 'white',
                fontWeight: 500,
                fontSize: '0.75rem',
                height: 20,
                '& .MuiChip-label': {
                  px: 1,
                },
              }}
            />
          ) : (
            <Chip
              label="Не выбрана"
              size="small"
              sx={{
                bgcolor: 'rgba(255,255,255,0.15)',
                color: 'white',
                fontWeight: 500,
                fontSize: '0.75rem',
                height: 20,
                '& .MuiChip-label': {
                  px: 1,
                },
              }}
            />
          )}
        </Box>

        {/* Подсказка, если нет выбранной группы */}
        {!selectedGroupTitle && (
          <Typography
            variant="body2"
            sx={{ 
              ml: 2, 
              display: { xs: 'none', sm: 'block' },
              color: 'rgba(255,255,255,0.8)',
              fontSize: '0.875rem',
            }}
          >
            (создайте или выберите группу)
          </Typography>
        )}

        {/* Растяжка */}
        <Box sx={{ flexGrow: 1 }} />

        {/* Кнопка добавления подгруппы */}
        <AddSubgroupButton />
      </Toolbar>
    </AppBar>
  );
}

export default AppBarCard;