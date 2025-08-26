import { 
  Button, 
  Dialog, 
  DialogActions, 
  DialogContent, 
  DialogContentText, 
  DialogTitle, 
  IconButton, 
  Menu, 
  MenuItem, 
  TextField 
} from "@mui/material";
import { MoreVert } from "@mui/icons-material";
import React, { useState } from "react";
import useMainStore from "../../store/store";
import { deleteGroupFromDb } from "../../services/dbService";

interface ChangeGroupButtonProps {
  groupId: number
}

function ChangeGroupButton({groupId} : ChangeGroupButtonProps) {
  // ==============================
  // Состояние
  // ==============================
  // const selectedGroupId = useMainStore((state) => state.selectedGroupId);
  const loadGroups = useMainStore((state) => state.loadGroups);
  const loadSubgroups = useMainStore((state) => state.loadSubgroups);

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const [openDialog, setOpenDialog] = useState(false);


  // ==============================
  // Обработчики открытия/закрытия
  // ==============================

  // Открытие выпадающего меню
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  // Закрытие выпадающего меню
  const handleClose = () => {
    setAnchorEl(null);
  };

  // Открытие диалога подтверждения удаления
  const handleClickOpenDialog = () => {
    setOpenDialog(true);
  };

  // Закрытие диалога
  const handleCloseDialog = () => {
    setOpenDialog(false);
  };


  // ==============================
  // Логика взаимодействия с бэкендом
  // ==============================
  
  async function handleDeleteGroup(): Promise<void> {
    await deleteGroupFromDb(groupId);
    loadGroups();
    loadSubgroups();
    handleCloseDialog();
  }

  // TODO BE добавить логику для кнопки Изменить название вычисления
  async function handleChangeGroupTitle(): Promise<void> {
    // await deleteGroupFromDb(selectedGroupId);
  }


  // ==============================
  // JSX: Компоненты UI
  // ==============================

  return (
    <>
      {/* Кнопка открытия меню */}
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
        <MenuItem onClick={handleChangeGroupTitle}>Редактировать</MenuItem>
        <MenuItem onClick={handleClickOpenDialog}>Удалить</MenuItem>
      </Menu>

      {/* Диалог подтверждения удаления */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>Удалить группу?</DialogTitle>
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