import { Box, TextField, Stack, Typography } from "@mui/material"

interface CalculationItemProps {
    id: string,
    title: string,
    expression: string,
    result: number
}

// TODO BE добавить логику изменения названия
// TODO BE добавить логику изменения выражения 
// TODO BE добавить логику подсчитывания результата

function CalculationItem({ id, title, expression, result }: CalculationItemProps) {
    function handleChangeTitle(): void {
        // TODO BE добавить логику изменения названия
    }

    const handleKeyDown = async () => {
        // TODO BE при нажатии enter - подтвреждение вычисления и смена фокуса
        // if (event.key === 'Enter') {
        //     await addCalculation(title, currExpr, calcExpr);
        //     await setAllCalculations();
        // }
    };

    function handleChangeExpression(): void {
        // TODO BE добавить логику изменения выражения и перерисовки
    }

    return (
        <>
            <Box
                key={id}
                sx={{
                    padding: '16px',
                    width: '100%'
                }}
            >
                <Stack spacing={1} direction="column">
                    <TextField
                        size='small'
                        value={title}
                        variant="standard"
                        onChange={handleChangeTitle}
                        label="Название выражения"
                    />

                    <TextField
                        value={expression}
                        onKeyDown={handleKeyDown}
                        onChange={handleChangeExpression}
                        variant="outlined"
                        label="Выражение"
                    />
                    <Typography>{result}</Typography>
                </Stack>
            </Box>
        </>

    );
}

export default CalculationItem;