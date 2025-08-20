import { Box, Typography, IconButton } from "@mui/material"
import DeleteIcon from '@mui/icons-material/Delete'; 

interface CalculationItemProps {
    id: string,
    title: string,
    expression: string,
    result: number
}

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
                <IconButton size="small" onClick={() => console.log('delete', id)}>
                    <DeleteIcon fontSize="small" />
                </IconButton>
            </Box>
        </Box>
    );
}

export default CalculationItem;