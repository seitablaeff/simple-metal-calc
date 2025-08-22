import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, IconButton, Menu, MenuItem, TextField } from "@mui/material";
import { MoreVert } from "@mui/icons-material";
import React, { useState } from "react";
import useMainStore from "../../store/store";
import { deleteGroupFromDb } from "../../services/dbService";

function ChangeGroupButton() {
    const selectedGroupId = useMainStore((state) => state.selectedGroupId);
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
    const open = Boolean(anchorEl);
    const handleClick = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };
    const handleClose = () => {
        setAnchorEl(null);
    };

    const [openDialog, setOpenDialog] = useState(false);
    const loadGroups = useMainStore((state) => state.loadGroups);

    const handleClickOpenDialog = () => {
        // При открытии диалога — устанавливаем дату по умолчанию
        setOpenDialog(true);
    };

    const handleCloseDialog = () => {
        setOpenDialog(false);
    };

    // TODO BE добавить логику для кнопки Удалить вычисление
    async function handleDeleteGroup(): Promise<void> {
        await deleteGroupFromDb(selectedGroupId);
        loadGroups();
        handleCloseDialog();
    }
    // TODO BE добаавить логику для кнопки Изменить название вычисления
    async function handleChangeGroupTitle(): Promise<void> {
        // await deleteGroupFromDb(selectedGroupId);
    }

    return (
        <>
            <IconButton size="small" onClick={handleClick}>
                <MoreVert fontSize="small" />
            </IconButton>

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
                <MenuItem onClick={handleChangeGroupTitle}>Редактировать</MenuItem>
                <MenuItem onClick={handleClickOpenDialog}>Удалить</MenuItem>
            </Menu>

            <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
                    <DialogTitle>Удалить группу?</DialogTitle>
            
                    {/* <DialogContent>
                      { <DialogContentText>
                        Заполните форму, чтобы добавить новую группу.
                      </DialogContentText>}
                      <TextField
                        autoFocus
                        margin="dense"
                        label="Название группы"
                        fullWidth
                        value={title} // <-- значение из состояния
                        onChange={(e) => setTitle(e.target.value)} // <-- обновляем при вводе
                      />
                    </DialogContent> */}
            
                    <DialogActions>
                      <Button onClick={handleCloseDialog} color="inherit">
                        Нет
                      </Button>
                      <Button onClick={handleDeleteGroup} variant="contained" color="primary">
                        Да
                      </Button>
                    </DialogActions>
                  </Dialog>
        </>
    );
}

export default ChangeGroupButton;