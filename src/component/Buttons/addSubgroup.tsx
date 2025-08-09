import { Button, Stack } from "@mui/material";

function AddSubgroupButton() {
    function handleAddGroup(): void {
        throw new Error("Function not implemented.");
    }

    return (
        <Stack spacing={2} sx={{ maxWidth: 320, p: 3, border: "1px solid black", borderRadius: 3, }}>
            <Button onClick={handleAddGroup}>Добавить группу</Button>
        </Stack>
    );
}

export default AddSubgroupButton;