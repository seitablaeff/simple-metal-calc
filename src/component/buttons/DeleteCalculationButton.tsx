import { IconButton, Tooltip } from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete'; 

function DeleteCalculationButton() {
    
    // TODO BE обавить логику для кнопки Удалить вычисление
    function handleDeleteCalculation(): void {
        throw new Error("Function not implemented.");
    }

    return (
        <Tooltip title="Удалить вычисление" arrow placement="top">
            <IconButton 
                size="small" 
                onClick={handleDeleteCalculation}
                sx={{
                    backgroundColor: 'rgba(239, 68, 68, 0.1)',
                    color: 'error.main',
                    border: '1px solid',
                    borderColor: 'error.light',
                    width: 32,
                    height: 32,
                    transition: 'all 0.2s ease-in-out',
                    '&:hover': {
                        backgroundColor: 'error.main',
                        color: 'white',
                        transform: 'scale(1.1)',
                        boxShadow: 2,
                    },
                    '&:active': {
                        transform: 'scale(0.95)',
                    }
                }}
            >
                <DeleteIcon fontSize="small" />
            </IconButton>
        </Tooltip>
    );
}

export default DeleteCalculationButton;