import TextField from '@mui/material/TextField';
import { Box, Button, Container, Stack, Typography } from '@mui/material';
import React, { type KeyboardEvent } from 'react';
import { addCalculation, submitCalculation } from '../services/calculationService';
import { useCalcStore } from '../store/store';
import { allowInput } from '../utils/utils';

function Calculator() {
    const calcExpr = useCalcStore((state) => state.calcExpr);
    const currExpr = useCalcStore((state) => state.currExpr);
    const title = useCalcStore((state) => state.title);
    const setCurrExpr = useCalcStore((state) => state.setCurrExpr);
    const setTitle = useCalcStore((state) => state.setTitle);
    const setAllCalculations = useCalcStore((state) => state.setAllCalculations);

    const handleChangeExpression = (event: React.ChangeEvent<HTMLInputElement>) => {
        const inputValue = event.target.value;
        if (allowInput(currExpr, inputValue)) {
            setCurrExpr(inputValue);
        }
    }

    const handleChangeTitle = (event: React.ChangeEvent<HTMLInputElement>) => {
        setTitle(event.target.value);
    };

    const handleKeyDown = async (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter') {
            await addCalculation(title, currExpr, calcExpr);
            await setAllCalculations();
        }
    };

    return (
        <>
            <Box
                sx={{
                    border: '1px solid black',
                    padding: '16px',
                    width: '20%'
                }}
            >
                <Stack spacing={1} direction="column">
                    <TextField
                        size='small'
                        value={title}
                        variant="outlined"
                        onChange={handleChangeTitle}
                        label="Название выражения"
                    />

                    <TextField
                        value={currExpr}
                        onKeyDown={handleKeyDown}
                        onChange={handleChangeExpression}
                        variant="outlined"
                        label="Выражение"
                    />

                    <Box display={"flex"} alignItems={"flex-start"}>
                        <Typography>{calcExpr}</Typography>
                        <Box ml="auto">
                            <Button
                                size='small'
                                variant="contained"
                                onClick={async () => {
                                    submitCalculation(title, currExpr, calcExpr, setAllCalculations);
                                }}
                            >
                                Добавить в бд
                            </Button>
                        </Box>
                    </Box>
                </Stack>
            </Box>
        </>
    );
}

export default Calculator;