import { Box, TextField, Stack, Typography } from "@mui/material"
import DeleteCalculationButton from "./buttons/DeleteCalculationButton";

interface CalculationItemProps {
    id: number,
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
                    p: 1.5,
                    width: '100%',
                    borderRadius: 1,
                    position: 'relative', // для позиционирования кнопки удаления
                    "&:hover": {
                        bgcolor: 'action.hover',
                    }
                }}
            >
                {/* Кнопка удаления — в правом верхнем углу */}
                <Box sx={{ position: 'absolute', top: 8, right: 8, zIndex: 1 }}>
                    <DeleteCalculationButton calculationId={id} />
                </Box>

                <Stack spacing={1} direction="column">
                    {/* Название — прибито слева */}
                    <TextField
                        size="small"
                        value={title}
                        variant="standard"
                        onChange={handleChangeTitle}
                        sx={{ bgcolor: 'background.paper', width: 'fit-content' }}
                    />

                    {/* Выражение и результат в одной строке */}
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <TextField
                            value={expression}
                            variant="outlined"
                            onChange={handleChangeExpression}
                            onKeyDown={handleKeyDown}
                            sx={{
                                bgcolor: 'background.paper',
                                flexGrow: 1,
                                '& .MuiInputBase-input': {
                                    fontSize: '20px', // или '0.875rem', '14px', '16px' и т.д.
                                    py: '8px',        // можно подогнать вертикальные отступы
                                },
                            }}
                        />
                        <Typography variant="body2" color="blue" noWrap fontSize={25}>
                            {result} ₽
                        </Typography>
                    </Box>
                </Stack>
            </Box>
        </>

    );
}

export default CalculationItem;