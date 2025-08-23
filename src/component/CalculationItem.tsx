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
                    p: 2,
                    width: '100%',
                    borderRadius: 1,
                    position: 'relative', // обязательной
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1,
                    flexDirection: 'column',
                }}
            >
                {/* Кнопка удаления — появляется при ховере на карточку */}
                <Box
                    sx={{
                        position: 'absolute',
                        top: 8,
                        right: 8,
                        zIndex: 1, // чтобы была сверху, если что
                    }}
                >
                    <DeleteCalculationButton calculationId={id} />
                </Box>

                {/* Основной контент */}
                <Stack spacing={2} direction="column" sx={{ flexGrow: 1, width: '100%' }}>
                    <TextField
                        size="small"
                        value={title}
                        variant="standard"
                        onChange={handleChangeTitle}
                        sx={{
                            bgcolor: 'background.paper',
                            width: 'fit-content'
                        }}
                    />
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, width: '100%' }}>
                        <TextField
                            value={expression}
                            variant="outlined"
                            onChange={handleChangeExpression}
                            onKeyDown={handleKeyDown}
                            sx={{
                                bgcolor: 'background.paper',
                                flexGrow: 1,
                                '& .MuiInputBase-input': {
                                    fontSize: '20px',
                                    py: '8px',
                                },
                            }}
                        />
                        <Typography variant="body2" color="blue" fontSize={25}>
                            {String(result) + " ₽"}
                        </Typography>
                    </Box>
                </Stack>
            </Box>
        </>

    );
}

export default CalculationItem;