import { IconButton, Menu, MenuItem, Dialog, DialogActions, DialogTitle, Button } from "@mui/material";
import { MoreVert } from "@mui/icons-material";
import React, { useState } from "react";
import { deleteSubgroupFromDb } from "../../services/dbService";
import useMainStore from "../../store/store";

interface ChangeSubgroupButtonProps {
    subgroupId: number;
}

function ChangeSubgroupButton({ subgroupId }: ChangeSubgroupButtonProps) {
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);

    const [openDialog, setOpenDialog] = useState(false);

    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    // Открытие диалога подтверждения
    const handleClickOpenDialog = () => {
        setOpenDialog(true);
        handleClose(); // Закрываем меню при открытии диалога
    };

    // Закрытие диалога
    const handleCloseDialog = () => {
        setOpenDialog(false);
    };

    const loadSubgroups = useMainStore((state) => state.loadSubgroups);

    // Логика удаления
    async function handleDeleteSubgroup(): Promise<void> {
        await deleteSubgroupFromDb(subgroupId);
        loadSubgroups();
        handleCloseDialog();
    }

    // TODO BE добавить логику для кнопки Изменить название подгруппы
    function handleChangeSubgroupTitle(): void {
        // Пока пусто — ты сам добавишь позже
        handleClose(); // Закрываем меню после клика
        throw new Error("Редактирование пока не реализовано");
    }

    return (
        <>
            {/* Кнопка с иконкой меню */}
            <IconButton size="small" onClick={handleClick}>
                <MoreVert fontSize="small" />
            </IconButton>

            {/* Выпадающее меню */}
            <Menu
                id="basic-menu"
                anchorEl={anchorEl}
                open={open}
                onClose={handleClose}
                slotProps={{
                    list: {
                        'aria-labelledby': 'basic-button',
                    },
                }}
            >
                <MenuItem onClick={handleChangeSubgroupTitle}>Редактировать</MenuItem>
                <MenuItem onClick={handleClickOpenDialog}>Удалить</MenuItem>
            </Menu>

            {/* Диалог подтверждения удаления */}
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

export default ChangeSubgroupButton;