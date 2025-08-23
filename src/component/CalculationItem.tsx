import { Box, TextField, Stack, Typography, Paper } from "@mui/material"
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
        <Paper
            elevation={1}
            sx={{
                p: 2,
                width: '100%',
                borderRadius: 2,
                position: 'relative',
                mb: 2,
                border: '1px solid',
                borderColor: 'divider',
                transition: 'all 0.2s ease-in-out',
                "&:hover": {
                    bgcolor: 'action.hover',
                    boxShadow: 3,
                    borderColor: 'primary.main',
                }
            }}
        >
            {/* Кнопка удаления — выровнена по правому краю */}
            <Box sx={{ 
                position: 'absolute', 
                top: 12, 
                right: 12, 
                zIndex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                <DeleteCalculationButton />
            </Box>

            <Stack spacing={2} direction="column" sx={{ pr: 6 }}> {/* pr: 6 для места под кнопку удаления */}
                {/* Название — прибито слева */}
                <TextField
                    size="small"
                    value={title}
                    variant="standard"
                    onChange={handleChangeTitle}
                    sx={{ 
                        bgcolor: 'background.paper', 
                        width: '100%',
                        '& .MuiInputBase-input': {
                            fontWeight: 500,
                            fontSize: '1rem',
                        }
                    }}
                />

                {/* Выражение и результат в одной строке */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <TextField
                        value={expression}
                        variant="outlined"
                        onChange={handleChangeExpression}
                        onKeyDown={handleKeyDown}
                        size="small"
                        sx={{
                            bgcolor: 'background.paper',
                            flexGrow: 1,
                            '& .MuiInputBase-input': {
                                fontSize: '1.1rem',
                                py: '8px',
                                fontWeight: 500,
                            },
                        }}
                    />
                    <Typography 
                        variant="h6" 
                        color="primary.main" 
                        sx={{ 
                            fontWeight: 600,
                            minWidth: 'fit-content',
                            whiteSpace: 'nowrap',
                            fontSize: '1.25rem'
                        }}
                    >
                        {result} ₽
                    </Typography>
                </Box>
            </Stack>
        </Paper>
    );
}

export default CalculationItem;