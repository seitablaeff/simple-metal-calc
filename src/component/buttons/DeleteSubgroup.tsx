import { Button, Dialog, DialogActions, DialogTitle, IconButton, Tooltip } from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';
import { deleteSubgroupFromDb } from "../../services/dbService";
import useMainStore from "../../store/store";
import React, { useState } from "react";

interface deleteSubgroupButtonProps {
    subgroupId: number
}

function DeleteSubgroupButton({ subgroupId }: deleteSubgroupButtonProps) {
    const loadSubgroups = useMainStore((state) => state.loadSubgroups);
    const loadGroups = useMainStore((state) => state.loadGroups);

    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);

    const [openDialog, setOpenDialog] = useState(false);

    // Открытие диалога подтверждения удаления
    const handleClickOpenDialog = () => {
        setOpenDialog(true);
    };

    // Закрытие диалога
    const handleCloseDialog = () => {
        setOpenDialog(false);
    };

    // TODO BE обавить логику для кнопки Удалить вычисление
    async function handleDeleteSubgroup(): Promise<void> {
        await deleteSubgroupFromDb(subgroupId);
        loadSubgroups();
    }

    return (
        <>
            <Tooltip title="Удалить подгруппу" arrow placement="top">
                <IconButton 
                    size="small" 
                    onClick={handleClickOpenDialog}
                    sx={{
                        backgroundColor: 'rgba(239, 68, 68, 0.1)',
                        color: 'error.main',
                        border: '1px solid',
                        borderColor: 'error.light',
                        width: 36,
                        height: 36,
                        transition: 'all 0.2s ease-in-out',
                        '&:hover': {
                            backgroundColor: 'error.main',
                            color: 'white',
                            transform: 'scale(1.1)',
                            boxShadow: 2,
                        },
                        '&:active': {
                            transform: 'scale(0.95)',
                        }
                    }}
                >
                    <DeleteIcon fontSize="small" />
                </IconButton>
            </Tooltip>
            <Dialog 
                open={openDialog} 
                onClose={handleCloseDialog} 
                maxWidth="sm" 
                fullWidth
                PaperProps={{
                    sx: {
                        borderRadius: 3,
                        boxShadow: 8,
                    }
                }}
            >
                <DialogTitle sx={{ fontWeight: 600, pb: 1 }}>
                    Удалить подгруппу?
                </DialogTitle>
                <DialogActions sx={{ px: 3, pb: 3, gap: 2 }}>
                    <Button 
                        onClick={handleCloseDialog} 
                        variant="outlined"
                        sx={{ borderRadius: 2, px: 3 }}
                    >
                        Отмена
                    </Button>
                    <Button 
                        onClick={handleDeleteSubgroup} 
                        variant="contained" 
                        color="error"
                        sx={{ borderRadius: 2, px: 3 }}
                    >
                        Удалить
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
}

export default DeleteSubgroupButton;