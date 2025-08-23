import { Alert, Button, Dialog, DialogActions, DialogTitle } from "@mui/material";
import AddIcon from '@mui/icons-material/Add';
import { addSubgroupToDb } from "../../services/dbService";
import useMainStore from "../../store/store";
import React, { useState } from "react";

function AddSubgroupButton() {
    const selectedGroupId = useMainStore((state) => state.selectedGroupId);
    const loadSubgroups = useMainStore((state) => state.loadSubgroups);
    const subgroups = useMainStore((state) => state.subgroups);
    const nextId = Math.max(0, ...subgroups.map(s => s.id)) + 1;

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
                sx={{
                    textTransform: 'none',
                    borderRadius: 1,
                }}
            >
                Добавить подгруппу
            </Button>

            <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
                <DialogTitle>Выберите группу</DialogTitle>
                <DialogActions>
                    <Button onClick={handleCloseDialog} color="inherit">
                        Закрыть
                    </Button>
                    <Button onClick={handleCloseDialog} variant="contained" color="primary">
                        Понятно
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
}

export default AddSubgroupButton;