import { Box, TextField, Typography, alpha } from "@mui/material";
import DeleteCalculationButton from "./buttons/DeleteCalculationButton";
import { useState } from "react";
import {
  setDbCalculationExpression,
  setDbCalculationResult,
  setDbCalculationTitle,
} from "../services/dbService";
import { mathEvaluate } from "../services/calculationService";
import useMainStore from "../store/store";

interface CalculationItemProps {
  id: number;
  title: string;
  expression: string;
  result: number;
}

function CalculationItem({
  id,
  title,
  expression,
  result,
}: CalculationItemProps) {
  const [localTitle, setLocalTitle] = useState(title);
  const [localExpression, setLocalExpression] = useState(expression);
  const [lastValidResult, setLastValidResult] = useState<number>(result);
  const [isTitleFocused, setIsTitleFocused] = useState(false);
  const [isExprFocused, setIsExprFocused] = useState(false);

  // Сохранение названия
  const handleSaveTitle = async (newTitle: string) => {
    setLocalTitle(newTitle);
    await setDbCalculationTitle(id, newTitle);
    setIsTitleFocused(false);
  };

  const handleKeyDownTitle = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      handleSaveTitle(localTitle);
    }
  };

  const handleChangeExpression = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newExpr = event.target.value;
    setLocalExpression(newExpr);

    const calculated = mathEvaluate(newExpr);
    if (isFinite(calculated)) {
      setLastValidResult(calculated);
    }
  };

  const handleSaveExpression = async (newExpression: string) => {
    const calculated = mathEvaluate(newExpression);
    const finalResult = isFinite(calculated) ? calculated : lastValidResult;

    setLocalExpression(newExpression);
    await setDbCalculationExpression(id, newExpression);
    await setDbCalculationResult(id, finalResult);

    await useMainStore.getState().loadSubgroups();
    setIsExprFocused(false);
  };

  const handleKeyDownExpression = (
    event: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (event.key === "Enter") {
      handleSaveExpression(localExpression);
    }
  };

  const calculatedResult = mathEvaluate(localExpression);
  const displayResult = isFinite(calculatedResult)
    ? calculatedResult
    : lastValidResult;

  return (
    <Box
      sx={{
        p: 2,
        width: "100%",
        borderRadius: 2,
        position: "relative",
        transition: "all 0.2s",
        "&:hover": {
          bgcolor: "action.hover",
          boxShadow: 1,
        },
        bgcolor: "background.default",
        border: "1px solid",
        borderColor: "divider",
      }}
    >
      {/* Кнопка удаления */}
      <Box sx={{ position: "absolute", top: 8, right: 8, zIndex: 2 }}>
        <DeleteCalculationButton calculationId={id} />
      </Box>

      {/* Основной контент */}
      <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
        {/* Заголовок */}
        <TextField
          value={localTitle}
          variant="standard"
          onChange={(e) => setLocalTitle(e.target.value)}
          onBlur={() => handleSaveTitle(localTitle)}
          onKeyDown={handleKeyDownTitle}
          onFocus={() => setIsTitleFocused(true)}
          placeholder="Введите название"
          sx={{
            fontWeight: 600,
            fontSize: "1.2rem",
            "& .MuiInput-root": {
              "&:before, &:after, &:hover:before": {
                borderBottom: isTitleFocused
                  ? `2px solid ${alpha("#1976d2", 0.5)}`
                  : "1px solid",
                transition: "border-color 0.2s",
              },
            },
            "& .MuiInput-input": {
              fontSize: "1.2rem",
              fontWeight: 600,
              color: "text.primary",
              py: 0.5,
            },
            "& .MuiInputBase-input::placeholder": {
              color: "text.secondary",
              opacity: 0.6,
            },
          }}
        />

        {/* Выражение */}
        <TextField
          value={localExpression}
          variant="outlined"
          onChange={handleChangeExpression}
          onBlur={() => handleSaveExpression(localExpression)}
          onKeyDown={handleKeyDownExpression}
          onFocus={() => setIsExprFocused(true)}
          placeholder="2 + 2 * 3"
          sx={{
            "& .MuiOutlinedInput-root": {
              bgcolor: isExprFocused
                ? alpha("#1976d2", 0.05)
                : "background.paper",
              borderRadius: 1,
              transition: "all 0.2s",
              "& fieldset": {
                borderColor: isExprFocused ? "#1976d2" : "divider",
                borderWidth: isExprFocused ? "2px" : "1px",
              },
              "&:hover fieldset": {
                borderColor: isExprFocused ? "#1976d2" : "text.primary",
              },
            },
            "& .MuiInputBase-input": {
              fontSize: "20px",
              py: "10px",
              px: 1.5,
              fontWeight: 500,
            },
          }}
        />

        {/* Результат — справа, с цветом и форматированием */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            mt: 0.5,
          }}
        >
          <Typography
            variant="body1"
            sx={{
              fontSize: "24px",
              fontWeight: 600,
              color: "blue",
              textAlign: "right",
            }}
          >
            {new Intl.NumberFormat("ru-RU").format(displayResult)} ₽
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

export default CalculationItem;