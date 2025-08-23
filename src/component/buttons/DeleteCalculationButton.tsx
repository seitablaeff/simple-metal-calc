import { IconButton } from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete'; 
import useMainStore from "../../store/store";

interface DeleteCalculationButtonProps {
    calculationId: number;
}

function DeleteCalculationButton({ calculationId }: DeleteCalculationButtonProps) {
    const deleteCalculation = useMainStore((state) => state.deleteCalculation);
    
    function handleDeleteCalculation(): void {
        deleteCalculation(calculationId);
    }

    return (
        <IconButton size="small" onClick={handleDeleteCalculation}>
            <DeleteIcon fontSize="small" />
        </IconButton>
    );
}

export default DeleteCalculationButton;