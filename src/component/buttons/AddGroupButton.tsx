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
    // дата по умолчанию
    setTitle(new Date().toLocaleDateString());
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleAdd = () => {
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
          borderRadius: 3,
          py: 1.5,
          fontWeight: 600,
          boxShadow: 2,
          transition: 'all 0.2s ease-in-out',
          '&:hover': {
            transform: 'translateY(-1px)',
            boxShadow: 4,
          },
          '&:active': {
            transform: 'translateY(0)',
          }
        }}
      >
        Добавить группу
      </Button>

      <Dialog 
        open={open} 
        onClose={handleClose} 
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
          Добавить группу
        </DialogTitle>

        <DialogContent sx={{ pb: 2 }}>
          <DialogContentText sx={{ mb: 2, color: 'text.secondary' }}>
            Заполните форму, чтобы добавить новую группу.
          </DialogContentText>
          <TextField
            autoFocus
            margin="dense"
            label="Название группы"
            fullWidth
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            sx={{
              '& .MuiOutlinedInput-root': {
                borderRadius: 2,
              }
            }}
          />
        </DialogContent>

        <DialogActions sx={{ px: 3, pb: 3, gap: 2 }}>
          <Button 
            onClick={handleClose} 
            variant="outlined"
            sx={{ borderRadius: 2, px: 3 }}
          >
            Отмена
          </Button>
          <Button 
            onClick={handleAdd} 
            variant="contained" 
            color="primary"
            sx={{ borderRadius: 2, px: 3 }}
          >
            Добавить
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default AddGroupButton;