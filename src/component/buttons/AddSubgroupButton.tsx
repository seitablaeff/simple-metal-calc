import { Button } from "@mui/material";
import AddIcon from '@mui/icons-material/Add';

function AddSubgroupButton() {
    function handleAddSubgroup(): void {
        throw new Error("Function not implemented.");
    }

    return (
        <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleAddSubgroup}
            sx={{
                textTransform: 'none',
                borderRadius: 1,
            }}
        >
            Добавить подгруппу
        </Button>
    );
}

export default AddSubgroupButton;