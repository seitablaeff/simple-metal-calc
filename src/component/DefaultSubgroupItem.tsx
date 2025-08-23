import { Paper, styled, Typography, Box } from "@mui/material";
import FolderOpenIcon from '@mui/icons-material/FolderOpen';

const SubgroupItem = styled(Paper)(({ theme }) => ({
    ...theme.typography.body2,
    textAlign: 'center',
    color: theme.palette.text.secondary,
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing(4),
    borderRadius: theme.spacing(2),
    boxShadow: theme.shadows[2],
    border: '2px dashed',
    borderColor: theme.palette.divider,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    transition: 'all 0.3s ease-in-out',
    '&:hover': {
        borderColor: theme.palette.primary.main,
        backgroundColor: 'rgba(59, 130, 246, 0.05)',
        transform: 'translateY(-2px)',
        boxShadow: theme.shadows[4],
    },
}));

function DefaultSubgroupItem() {
    return (
        <SubgroupItem>
            <Box sx={{ 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center',
                gap: 2
            }}>
                <FolderOpenIcon 
                    sx={{ 
                        fontSize: 64, 
                        color: 'text.secondary',
                        opacity: 0.6
                    }} 
                />
                <Typography 
                    variant="h6" 
                    sx={{ 
                        fontWeight: 600,
                        color: 'text.primary'
                    }}
                >
                    Подгруппы
                </Typography>
                <Typography 
                    variant="body2" 
                    color="text.secondary"
                    sx={{ maxWidth: 200 }}
                >
                    Выберите группу слева, чтобы увидеть подгруппы и вычисления
                </Typography>
            </Box>
        </SubgroupItem>
    );
}

export default DefaultSubgroupItem;