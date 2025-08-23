import { AppBar, Toolbar, Typography, Box, Chip, useTheme, useMediaQuery } from "@mui/material";
import AddSubgroupButton from "./buttons/AddSubgroupButton";
import useMainStore from "../store/store";

function AppBarCard() {
    const drawerWidth = useMainStore((state) => state.drawerWidth);
    const selectedGroupId = useMainStore((state) => state.selectedGroupId);
    const groups = useMainStore((state) => state.groups);
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

    const selectedGroup = groups.find(group => group.id === selectedGroupId);
    const selectedGroupTitle = selectedGroup ? selectedGroup.title : 'Выберите группу';

    return (
        <AppBar
            position="fixed"
            elevation={0}
            sx={{
                width: `calc(100% - ${drawerWidth}px)`,
                ml: `${drawerWidth}px`,
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(10px)',
                borderBottom: '1px solid',
                borderColor: 'divider',
                zIndex: (theme) => theme.zIndex.drawer + 1,
                '@media (max-width: 768px)': {
                    width: '100%',
                    ml: 0,
                }
            }}
        >
            <Toolbar sx={{ 
                minHeight: { xs: 56, sm: 64 },
                px: { xs: 1, sm: 2 },
            }}>
                {/* Заголовок слева */}
                <Box sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: { xs: 1, sm: 2 },
                    flex: 1,
                    minWidth: 0,
                }}>
                    <Typography 
                        variant={isMobile ? "subtitle1" : "h6"}
                        sx={{ 
                            color: 'text.primary',
                            fontWeight: 600,
                            background: selectedGroupId === 0 
                                ? 'linear-gradient(135deg, #64748b 0%, #94a3b8 100%)'
                                : 'linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)',
                            backgroundClip: 'text',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap',
                        }}
                    >
                        {selectedGroupTitle}
                    </Typography>
                    
                    {selectedGroupId !== 0 && !isMobile && (
                        <Chip 
                            label="Активна" 
                            size="small" 
                            color="primary" 
                            variant="outlined"
                            sx={{ 
                                borderRadius: 2,
                                borderWidth: 2,
                                fontWeight: 600,
                                flexShrink: 0,
                            }}
                        />
                    )}
                </Box>
                
                {/* Кнопка добавления подгруппы */}
                <AddSubgroupButton />
            </Toolbar>
        </AppBar>
    );
}

export default AppBarCard;