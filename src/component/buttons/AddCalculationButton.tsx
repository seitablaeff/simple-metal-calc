import { Button } from "@mui/material";
import AddIcon from '@mui/icons-material/Add';
import useMainStore from "../../store/store";

interface AddCalculationButtonProps {
    subgroupId: number;
}

function AddCalculationButton({ subgroupId }: AddCalculationButtonProps) {
    const addCalculation = useMainStore((state) => state.addCalculation);

    function handleAddCalculation(): void {
        // Создаем новое вычисление с дефолтными значениями
        addCalculation(
            subgroupId,
            "Новое вычисление",
            "0",
            0
        );
    }

    return (
        <>
            <Button
                variant="text"
                fullWidth
                startIcon={<AddIcon />}
                onClick={handleAddCalculation}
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