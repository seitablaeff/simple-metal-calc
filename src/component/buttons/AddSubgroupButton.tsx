import { Button } from "@mui/material";
import AddIcon from '@mui/icons-material/Add';
import { addSubgroupToDb } from "../../services/dbService";

function AddSubgroupButton() {
    function handleAddSubgroup(): void {
        // await addSubgroupToDb();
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