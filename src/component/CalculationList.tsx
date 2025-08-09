import { TableContainer, Paper, Table, TableHead, TableRow, TableCell, TableBody } from "@mui/material";
import { db } from '../utils/db';

const elements = await db.calculations.toArray();

function CalculationList() {
    return (
        <>
            <TableContainer component={Paper}>
                <Table sx={{ minWidth: 50 }} aria-label="simple table">
                    <TableHead>
                        <TableRow>
                            <TableCell>Выражение</TableCell>
                            <TableCell>Название</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                    {elements.map((element) => (
                        <TableRow>
                            <TableCell>{element.expression}</TableCell>
                            <TableCell>{element.title}</TableCell>
                        </TableRow>
                    ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </>
    );
}

export default CalculationList