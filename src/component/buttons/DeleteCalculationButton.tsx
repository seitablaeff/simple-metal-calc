import { IconButton } from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete'; 

function DeleteCalculationButton() {
    
    // TODO BE обавить логику для кнопки Удалить вычисление
    function handleDeleteCalculation(): void {
        throw new Error("Function not implemented.");
    }

    return (
        <IconButton size="small" onClick={handleDeleteCalculation}>
            <DeleteIcon fontSize="small" />
        </IconButton>
    );
}

export default DeleteCalculationButton;