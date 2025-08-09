import TextField from '@mui/material/TextField'
import { Button, Typography } from '@mui/material'
import useCalcStore from '../store';
import { db } from '../utils/db';

async function addCalculation(title: string, expression: string, result: number) {
    await db.calculations.add({ title, expression, result });
}

function Calculator() {
    const calcExpr = useCalcStore((state) => state.calcExpr);
    const currExpr = useCalcStore((state) => state.currExpr);
    const title = useCalcStore((state) => state.title);
    const setCurrExpr = useCalcStore((state) => state.setCurrExpr);
    const setTitle = useCalcStore((state) => state.setTitle);
    

    const handleChangeExpression = (event: React.ChangeEvent<HTMLInputElement>) => {
        setCurrExpr(event.target.value)
    }

    const handleChangeTitle = (event: React.ChangeEvent<HTMLInputElement>) => {
        setTitle(event.target.value)
    }

    return (
        <>
            <TextField
                value={title}
                variant="outlined"
                onChange={handleChangeTitle}
                label="Название выражения"
            />

            <TextField
                value={currExpr}
                onChange={handleChangeExpression}
                variant="outlined"
                label="Выражение"
            />

            <Typography>{calcExpr}</Typography>
            <Button variant='contained' onClick={() => {
                addCalculation(title, currExpr, calcExpr)
            }}>=</Button>
        </>
    );
}

export default Calculator