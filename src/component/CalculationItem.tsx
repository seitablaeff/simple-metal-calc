import { Box, Typography, IconButton } from "@mui/material"
import DeleteCalculationButton from "./buttons/DeleteCalculationButton";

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
    return (
        <Box
            key={id}
            sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mb: 1,
            }}
        >
            <Box>
                <Typography variant="body2" fontWeight={500}>
                    {title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                    {expression}
                </Typography>
            </Box>

            <Box display="flex" alignItems="center" gap={1}>
                <Typography variant="body2" color="primary">
                    {result}
                </Typography>
                {/* кнопка Удалить вычисление */}
                <DeleteCalculationButton/>
            </Box>
        </Box>
    );
}

export default CalculationItem;