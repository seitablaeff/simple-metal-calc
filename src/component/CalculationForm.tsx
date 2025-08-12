import { Stack, TextField } from "@mui/material";
import { useCalcStore } from "../store/calculationsStore";
import Calculator from "./Calculator";

function CalculationForm() {
    const title = useCalcStore((state) => state.title);
    const setTitle = useCalcStore((state) => state.setTitle);

    const handleChangeTitle = (event: React.ChangeEvent<HTMLInputElement>) => {
        setTitle(event.target.value);
    };

    return (
        <>
            <Stack spacing={2} sx={{ maxWidth: 320, p: 3, border: "1px solid black", borderRadius: 3, }}>
                <TextField
                    fullWidth
                    size="small"
                    variant="outlined"
                    label="Название выражения"
                    value={title}
                    onChange={handleChangeTitle} />
                <Calculator />
            </Stack>
        </>
    );
}

export default CalculationForm;

/* 
<Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, width: '100%' }}>
  {items.map((item, index) => (
    <Box key={index} sx={{ width: 'calc(25% - 8px)' }}>
      <TextField fullWidth size="small" value={item.value} />
    </Box>
  ))}

     Кнопка "добавить" — тоже с такой же шириной, чтобы встать в сетку }
  <Box sx={{ width: 'calc(25% - 8px)' }}>
    <Button fullWidth onClick={handleAdd}>
      Добавить
    </Button>
  </Box>
</Box>
*/