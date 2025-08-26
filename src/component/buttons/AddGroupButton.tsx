import { Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, TextField } from "@mui/material";
import AddIcon from '@mui/icons-material/Add';
import { useState } from "react";
import { addGroupToDb } from "../../services/dbService";
import useMainStore from "../../store/store";

function AddGroupButton() {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const loadGroups = useMainStore((state) => state.loadGroups);

  const handleClickOpen = () => {
    // При открытии диалога — устанавливаем дату по умолчанию
    setTitle(new Date().toLocaleDateString());
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleAdd = () => {
    // Используем то, что ввёл пользователь (или дата, если не менял)
    if (title.trim()) {
      addGroupToDb({ title });
      loadGroups();
      handleClose(); 
    }
  };

  return (
    <>
      <Button
        variant="contained"
        fullWidth
        startIcon={<AddIcon />}
        onClick={handleClickOpen}
        sx={{
          textTransform: 'none',
          borderRadius: 1,
        }}
      >
        Добавить группу
      </Button>

      <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
        <DialogTitle>Добавить группу</DialogTitle>

        <DialogContent>
          <DialogContentText>
            Заполните форму, чтобы добавить новую группу.
          </DialogContentText>
          <TextField
            autoFocus
            margin="dense"
            label="Название группы"
            fullWidth
            value={title} // <-- значение из состояния
            onChange={(e) => setTitle(e.target.value)} // <-- обновляем при вводе
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose} color="inherit">
            Отмена
          </Button>
          <Button onClick={handleAdd} variant="contained" color="primary">
            Добавить
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default AddGroupButton;