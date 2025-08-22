import { Button } from "@mui/material";
import AddIcon from '@mui/icons-material/Add';

function AddCalculationButton() {
    function handleDeleteCalculation(): void {
        throw new Error("Function not implemented.");
    }

    return (
        <>
            <Button
                variant="text"
                fullWidth
                startIcon={<AddIcon />}
                onClick={handleDeleteCalculation}
                sx={{
                    textTransform: 'none',
                    borderRadius: 1,
                    backgroundColor: "#f3f4f6",
                    color: "black"
                }}
            >
                Добавить вычисление
            </Button>
        </>
    );
}

export default AddCalculationButton;