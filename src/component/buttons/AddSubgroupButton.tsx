import { Alert, Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, useTheme, useMediaQuery } from "@mui/material";
import AddIcon from '@mui/icons-material/Add';
import { addSubgroupToDb } from "../../services/dbService";
import useMainStore from "../../store/store";
import React, { useState } from "react";

function AddSubgroupButton() {
    const selectedGroupId = useMainStore((state) => state.selectedGroupId);
    const loadSubgroups = useMainStore((state) => state.loadSubgroups);
    const subgroups = useMainStore((state) => state.subgroups);
    const nextId = Math.max(0, ...subgroups.map(s => s.id)) + 1;
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);

    const [openDialog, setOpenDialog] = useState(false);

    // Открытие диалога подтверждения удаления
    const handleOpenDialog = () => {
        setOpenDialog(true);
    };

    // Закрытие диалога
    const handleCloseDialog = () => {
        setOpenDialog(false);
    };

    const handleAddSubgroup = () => {
        if (selectedGroupId == 0) {
            handleOpenDialog();
            return;
        }
        else {
            addSubgroupToDb({ title: `Подгруппа ${nextId}`, groupId: selectedGroupId });
            loadSubgroups();
        }
    };

    return (
        <>
            <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={handleAddSubgroup}
                size={isMobile ? "small" : "medium"}
                sx={{
                    textTransform: 'none',
                    borderRadius: 3,
                    px: { xs: 2, sm: 3 },
                    py: { xs: 1, sm: 1.5 },
                    fontWeight: 600,
                    boxShadow: 2,
                    transition: 'all 0.2s ease-in-out',
                    fontSize: { xs: '0.875rem', sm: '1rem' },
                    '&:hover': {
                        transform: 'translateY(-1px)',
                        boxShadow: 4,
                    },
                    '&:active': {
                        transform: 'translateY(0)',
                    }
                }}
            >
                {isMobile ? 'Добавить' : 'Добавить подгруппу'}
            </Button>

            <Dialog 
                open={openDialog} 
                onClose={handleCloseDialog} 
                maxWidth="sm" 
                fullWidth
                PaperProps={{
                    sx: {
                        borderRadius: 3,
                        boxShadow: 8,
                        mx: { xs: 2, sm: 'auto' },
                    }
                }}
            >
                <DialogTitle sx={{ fontWeight: 600, pb: 1 }}>
                    Выберите группу
                </DialogTitle>
                <DialogContent sx={{ pb: 2 }}>
                    <DialogContentText sx={{ color: 'text.secondary' }}>
                        Для добавления подгруппы сначала выберите группу в левом меню.
                    </DialogContentText>
                </DialogContent>
                <DialogActions sx={{ px: 3, pb: 3 }}>
                    <Button 
                        onClick={handleCloseDialog} 
                        variant="contained" 
                        color="primary"
                        sx={{ borderRadius: 2, px: 3 }}
                    >
                        Понятно
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
}

export default AddSubgroupButton;