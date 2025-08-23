import { Button } from "@mui/material";
import AddIcon from '@mui/icons-material/Add';
import { addCalculationToDb } from "../../services/dbService";
import useMainStore from "../../store/store";

interface AddCalculationButtonProps {
    subgroupId: number
}

function AddCalculationButton({ subgroupId } : AddCalculationButtonProps) {
    const calculations = useMainStore((state) => state.calculations);
    const loadCalculations = useMainStore((state) => state.loadCalculations);
    const nextId = Math.max(0, ...calculations.map(s => s.id)) + 1;

    async function handleAddCalculation() {
        await addCalculationToDb({
            title: `Вычисление ${nextId}`, 
            subgroupId: subgroupId,
            expression: "4*2*(2/1)",
            result: 16
        });
        loadCalculations();
    }

    return (
        <Button
            variant="outlined"
            fullWidth
            startIcon={<AddIcon />}
            onClick={handleAddCalculation}
            sx={{
                textTransform: 'none',
                borderRadius: 3,
                borderWidth: 2,
                borderColor: 'primary.main',
                color: 'primary.main',
                backgroundColor: 'rgba(59, 130, 246, 0.05)',
                fontWeight: 600,
                py: 1.5,
                transition: 'all 0.2s ease-in-out',
                '&:hover': {
                    backgroundColor: 'primary.main',
                    color: 'white',
                    borderColor: 'primary.main',
                    transform: 'translateY(-1px)',
                    boxShadow: 3,
                },
                '&:active': {
                    transform: 'translateY(0)',
                }
            }}
        >
            Добавить вычисление
        </Button>
    );
}

export default AddCalculationButton;