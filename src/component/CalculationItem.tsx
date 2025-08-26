import { Box, TextField, Stack, Typography } from "@mui/material";
import DeleteCalculationButton from "./buttons/DeleteCalculationButton";
import { useState } from "react";
import { setDbCalculationExpression, setDbCalculationResult, setDbCalculationTitle } from "../services/dbService";
import { mathEvaluate } from "../services/calculationService";
import useMainStore from "../store/store";

interface CalculationItemProps {
    id: number;
    title: string;
    expression: string;
    result: number;
}

function CalculationItem({ id, title, expression, result }: CalculationItemProps) {
    const [localTitle, setLocalTitle] = useState(title);
    const [localExpression, setLocalExpression] = useState(expression);
    const [lastValidResult, setLastValidResult] = useState<number>(result);

    // Сохранение названия
    const handleSaveTitle = async (newTitle: string) => {
        setLocalTitle(newTitle);
        await setDbCalculationTitle(id, newTitle);
    };

    const handleKeyDownTitle = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Enter") {
            handleSaveTitle(localTitle);
        }
    };

    // Обновляем выражение и запоминаем валидный результат
    const handleChangeExpression = (event: React.ChangeEvent<HTMLInputElement>) => {
        const newExpr = event.target.value;
        setLocalExpression(newExpr);

        const calculated = mathEvaluate(newExpr);
        if (isFinite(calculated)) {
            setLastValidResult(calculated);
        }
    };

    // Сохранение выражения и результата
    const handleSaveExpression = async (newExpression: string) => {
        const calculated = mathEvaluate(newExpression);
        const finalResult = isFinite(calculated) ? calculated : lastValidResult;

        setLocalExpression(newExpression);
        await setDbCalculationExpression(id, newExpression);
        await setDbCalculationResult(id, finalResult);

        // 🔥 Принудительно обновляем subgroups в store
        await useMainStore.getState().loadSubgroups();
    };

    const handleKeyDownExpression = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Enter") {
            handleSaveExpression(localExpression);
        }
    };

    const calculatedResult = mathEvaluate(localExpression);
    const displayResult = isFinite(calculatedResult) ? calculatedResult : lastValidResult;

    return (
        <Box
            key={id}
            sx={{
                p: 2,
                width: "100%",
                borderRadius: 1,
                position: "relative",
                "&:hover": {
                    bgcolor: "action.hover",
                },
                display: "flex",
                alignItems: "center",
                gap: 1,
                flexDirection: "column",
            }}
        >
            {/* Кнопка удаления */}
            <Box sx={{ position: "absolute", top: 8, right: 8, zIndex: 1 }}>
                <DeleteCalculationButton calculationId={id} />
            </Box>

            {/* Основной контент */}
            <Stack spacing={1} direction="column" sx={{ flexGrow: 1, width: "100%" }}>
                {/* Поле названия */}
                <TextField
                    size="small"
                    value={localTitle}
                    variant="standard"
                    onChange={(e) => setLocalTitle(e.target.value)}
                    onBlur={() => handleSaveTitle(localTitle)}
                    onKeyDown={handleKeyDownTitle}
                    sx={{
                        bgcolor: "background.paper",
                        width: "fit-content",
                    }}
                />

                {/* Поле выражения */}
                <TextField
                    value={localExpression}
                    variant="outlined"
                    onChange={handleChangeExpression}
                    onBlur={() => handleSaveExpression(localExpression)}
                    onKeyDown={handleKeyDownExpression}
                    sx={{
                        bgcolor: "background.paper",
                        width: "100%",
                        "& .MuiInputBase-input": {
                            fontSize: "20px",
                            py: "8px",
                        },
                    }}
                />

                {/* Результат — следующей строкой, справа */}
                <Box sx={{ width: "100%", display: "flex", justifyContent: "flex-end" }}>
                    <Typography
                        variant="body2"
                        color="blue"
                        fontSize={25}
                    >
                        {new Intl.NumberFormat('ru-RU').format(displayResult)} ₽
                    </Typography>
                </Box>
            </Stack>
        </Box>
    );
}

export default CalculationItem;