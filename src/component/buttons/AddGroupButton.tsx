import { Button } from "@mui/material";
import AddIcon from '@mui/icons-material/Add';

// TODO добавить логику для кнопки добавления нового Group
function handleAdd(): void {
    throw new Error("Function not implemented.");
}

function AddGroupButton() {
    return (
        <Button
            variant="contained"
            fullWidth
            startIcon={<AddIcon />}
            onClick={handleAdd}
            sx={{
                textTransform: 'none', 
                borderRadius: 1,
            }}
        >
            Добавить группу
        </Button>
    );
}

export default AddGroupButton;
