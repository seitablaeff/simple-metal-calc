import { Button, Dialog, DialogActions, DialogTitle, IconButton } from "@mui/material";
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
            <IconButton size="small" onClick={handleClickOpenDialog}>
                <DeleteIcon fontSize="small" />
            </IconButton>
            <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
                <DialogTitle>Удалить подгруппу?</DialogTitle>
                <DialogActions>
                    <Button onClick={handleCloseDialog} color="inherit">
                        Нет
                    </Button>
                    <Button onClick={handleDeleteSubgroup} variant="contained" color="primary">
                        Да
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
}

export default DeleteSubgroupButton;