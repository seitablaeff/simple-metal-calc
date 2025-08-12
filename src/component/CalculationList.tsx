import { TableContainer, Paper, Table, TableHead, TableRow, TableCell, TableBody, Button } from "@mui/material";
import { deleteAllCalculations } from "../db/dbService";
import { useCalcStore } from "../store/calculationsStore";

function CalculationList() {
    const allExpr = useCalcStore((state) => state.calculations);
    const setAllCalculations = useCalcStore((state) => state.setCalculations);

    const handleDeleteCalculations = () => {
        deleteAllCalculations();
        setAllCalculations();        
    }

    return (
        <>
            <Button variant='contained' onClick={handleDeleteCalculations}>Очистить все данные</Button>
            <TableContainer component={Paper}>
                <Table sx={{ minWidth: 50 }} aria-label="simple table">
                    <TableHead>
                        <TableRow>
                            {/* <TableCell>Выражение</TableCell>
                            <TableCell>Название</TableCell> */}
                            <TableCell>ID</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                    {allExpr.map((element) => (
                        <TableRow key={element.id}>
                            {/* <TableCell>{element.expression}</TableCell>
                            <TableCell>{element.title}</TableCell> */}
                            <TableCell>{element.id}</TableCell>
                        </TableRow>
                    ))}
                    </TableBody>
                </Table>
            </TableContainer>
        </>
    );
}

export default CalculationList