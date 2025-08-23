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
  TextField,
  Tooltip
} from "@mui/material";
import { MoreVert } from "@mui/icons-material";
import React, { useState } from "react";
import useMainStore from "../../store/store";
import { deleteGroupFromDb } from "../../services/dbService";

function ChangeGroupButton() {
  // ==============================
  // Состояние
  // ==============================
  const selectedGroupId = useMainStore((state) => state.selectedGroupId);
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
    handleClose(); // Закрываем меню при открытии диалога
  };

  // Закрытие диалога
  const handleCloseDialog = () => {
    setOpenDialog(false);
  };


  // ==============================
  // Логика взаимодействия с бэкендом
  // ==============================
  
  async function handleDeleteGroup(): Promise<void> {
    await deleteGroupFromDb(selectedGroupId);
    loadGroups();
    loadSubgroups();
    handleCloseDialog();
  }

  // TODO BE добавить логику для кнопки Изменить название вычисления
  async function handleChangeGroupTitle(): Promise<void> {
    // await deleteGroupFromDb(selectedGroupId);
    handleClose(); // Закрываем меню
  }


  // ==============================
  // JSX: Компоненты UI
  // ==============================

  return (
    <>
      {/* Кнопка открытия меню */}
      <Tooltip title="Действия с группой" arrow placement="top">
        <IconButton 
          size="small" 
          onClick={handleClick}
          sx={{
            backgroundColor: 'rgba(59, 130, 246, 0.1)',
            color: 'primary.main',
            border: '1px solid',
            borderColor: 'primary.light',
            width: 36,
            height: 36,
            transition: 'all 0.2s ease-in-out',
            '&:hover': {
              backgroundColor: 'primary.main',
              color: 'white',
              transform: 'scale(1.1)',
              boxShadow: 2,
            },
            '&:active': {
              transform: 'scale(0.95)',
            }
          }}
        >
          <MoreVert fontSize="small" />
        </IconButton>
      </Tooltip>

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
        PaperProps={{
          sx: {
            borderRadius: 2,
            boxShadow: 4,
            mt: 1,
          }
        }}
      >
        <MenuItem 
          onClick={handleChangeGroupTitle}
          sx={{ 
            borderRadius: 1, 
            mx: 1, 
            my: 0.5,
            '&:hover': {
              backgroundColor: 'primary.light',
              color: 'white',
            }
          }}
        >
          Редактировать
        </MenuItem>
        <MenuItem 
          onClick={handleClickOpenDialog}
          sx={{ 
            borderRadius: 1, 
            mx: 1, 
            my: 0.5,
            color: 'error.main',
            '&:hover': {
              backgroundColor: 'error.light',
              color: 'white',
            }
          }}
        >
          Удалить
        </MenuItem>
      </Menu>

      {/* Диалог подтверждения удаления */}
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
          Удалить группу?
        </DialogTitle>
        <DialogContent sx={{ pb: 2 }}>
          <DialogContentText sx={{ color: 'text.secondary' }}>
            Это действие нельзя отменить. Все подгруппы и вычисления в этой группе также будут удалены.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3, gap: 2 }}>
          <Button 
            onClick={handleCloseDialog} 
            variant="outlined"
            sx={{ borderRadius: 2, px: 3 }}
          >
            Отмена
          </Button>
          <Button 
            onClick={handleDeleteGroup} 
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

export default ChangeGroupButton;