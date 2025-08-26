import { Button, Dialog, DialogActions, DialogContent, DialogTitle, TextField } from "@mui/material";
import AddIcon from '@mui/icons-material/Add';
import { useState } from "react";
import { addGroupToDb } from "../../services/dbService";
import useMainStore from "../../store/store";

function AddGroupButton() {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const loadGroups = useMainStore((state) => state.loadGroups);

  const handleClickOpen = () => {
    setTitle(''); // ❌ Не ставим дату — это неудобно
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setTitle('');
  };

  const handleAdd = async () => {
    const trimmed = title.trim();
    if (!trimmed) {
      // Можно добавить небольшое уведомление, но хотя бы не добавлять
      return;
    }

    try {
      await addGroupToDb({ title: trimmed });
      await loadGroups(); // обновляем список
      handleClose();
    } catch (error) {
      console.error("Не удалось добавить группу", error);
      // Можно показать Snackbar с ошибкой
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAdd();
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
          mt: 1,
          mb: 2,
        }}
      >
        Добавить группу
      </Button>

      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="xs"
        fullWidth
        keepMounted={false} // 🔁 Пересоздаёт диалог при открытии — чистое состояние
      >
        <DialogTitle>Новая группа</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Название"
            placeholder="Например: Понедельник"
            type="text"
            fullWidth
            variant="outlined"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            helperText="Введите название группы"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} color="inherit">
            Отмена
          </Button>
          <Button
            onClick={handleAdd}
            variant="contained"
            disabled={!title.trim()}
            color="primary"
          >
            Добавить
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default AddGroupButton;