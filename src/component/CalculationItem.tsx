import { Box, Typography, IconButton } from "@mui/material";
import DeleteIcon from "@mui/icons-material/DeleteOutline";
import DeleteCalculationButton from "./buttons/DeleteCalculationButton";
import { useState } from "react";
import { setDbCalculationExpression, setDbCalculationResult, setDbCalculationTitle } from "../services/dbService";
import { mathEvaluate } from "../services/calculationService";
import useMainStore from "../store/store";
import { alpha } from "@mui/material/styles";

interface CalculationItemProps {
  id: number;
  title: string;
  expression: string;
  result: number;
}

function CalculationItem({ id, title: initialTitle, expression: initialExpression, result }: CalculationItemProps) {
  const [localTitle, setLocalTitle] = useState(initialTitle);
  const [localExpression, setLocalExpression] = useState(initialExpression);
  const [lastValidResult, setLastValidResult] = useState<number>(result);
  const [isHovered, setIsHovered] = useState(false);

  // Сохранение названия
  const handleSaveTitle = async (newTitle: string) => {
    const trimmed = newTitle.trim();
    if (!trimmed) return;
    setLocalTitle(trimmed);
    await setDbCalculationTitle(id, trimmed);
  };

  const handleTitleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    handleSaveTitle(e.currentTarget.textContent || "Без названия");
  };

  const handleTitleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      (e.target as HTMLDivElement).blur();
    }
  };

  // Обновление выражения (в реальном времени)
  const handleChangeExpression = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newExpr = e.target.value;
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
    await useMainStore.getState().loadSubgroups(); // обновляем total
  };

  const handleExpressionKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSaveExpression(localExpression);
    }
  };

  // Вычисляем текущий результат
  const calculatedResult = mathEvaluate(localExpression);
  const displayResult = isFinite(calculatedResult) ? calculatedResult : lastValidResult;
  const formattedResult = new Intl.NumberFormat("ru-RU").format(displayResult);

  return (
    <Box
      sx={{
        p: 1.5,
        borderRadius: 2,
        position: "relative",
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        background: (theme) => `linear-gradient(135deg, ${theme.palette.background.paper} 0%, ${alpha(theme.palette.primary.main, 0.02)} 100%)`,
        border: 1,
        borderColor: 'transparent',
        display: "flex",
        flexDirection: "column",
        gap: 0.75,
        minHeight: 120, // Фиксированная минимальная высота для сетки
        "&:hover": {
          bgcolor: (theme) => alpha(theme.palette.primary.main, 0.04),
          borderColor: (theme) => alpha(theme.palette.primary.main, 0.2),
          transform: 'translateY(-2px)',
          boxShadow: (theme) => `0 2px 8px ${alpha(theme.palette.primary.main, 0.1)}`,
        },
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Кнопка удаления — появляется при наведении */}
      <IconButton
        size="small"
        sx={{
          position: "absolute",
          top: 4,
          right: 4,
          opacity: isHovered ? 1 : 0,
          transition: "all 0.3s ease",
          color: "error.main",
          bgcolor: (theme) => alpha(theme.palette.error.main, 0.1),
          width: 24,
          height: 24,
          "&:hover": {
            bgcolor: "error.main",
            color: "white",
            transform: "scale(1.1)",
          },
        }}
      >
        <DeleteCalculationButton calculationId={id} />
      </IconButton>

      {/* Название — редактируемое по клику */}
      <Box
        component="span"
        contentEditable
        suppressContentEditableWarning
        sx={{
          fontWeight: 600,
          fontSize: "0.875rem",
          color: "text.primary",
          px: 1,
          py: 0.5,
          borderRadius: 1,
          outline: "none",
          cursor: "text",
          userSelect: "text",
          transition: "all 0.2s ease",
          lineHeight: 1.2,
          maxHeight: 40,
          overflow: "hidden",
          "&:focus, &:hover": {
            bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
            color: "primary.main",
          },
        }}
        onBlur={handleTitleBlur}
        onKeyDown={handleTitleKeyDown}
        onClick={(e) => e.stopPropagation()}
      >
        {localTitle}
      </Box>

      {/* Поле ввода выражения с улучшенным дизайном */}
      <Box
        sx={{
          position: 'relative',
          '&::before': {
            content: '""',
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 0,
            height: 2,
            background: (theme) => `linear-gradient(90deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
            borderRadius: 1,
            transform: 'scaleX(0)',
            transition: 'transform 0.3s ease',
          },
          '&:focus-within::before': {
            transform: 'scaleX(1)',
          },
        }}
      >
        <input
          type="text"
          value={localExpression}
          onChange={handleChangeExpression}
          onBlur={() => handleSaveExpression(localExpression)}
          onKeyDown={handleExpressionKeyDown}
          placeholder="0"
          style={{
            fontSize: "14px",
            padding: "8px 12px",
            border: "1px solid",
            borderColor: "transparent",
            borderRadius: "6px",
            width: "100%",
            outline: "none",
            background: alpha('#6366f1', 0.03),
            color: "text.primary",
            fontFamily: '"JetBrains Mono", "Fira Code", "Consolas", monospace',
            transition: "all 0.2s ease",
          }}
          onFocus={(e) => {
            e.target.style.background = alpha('#6366f1', 0.08);
            e.target.style.borderColor = alpha('#6366f1', 0.3);
          }}
          onBlur={(e) => {
            e.target.style.background = alpha('#6366f1', 0.03);
            e.target.style.borderColor = 'transparent';
          }}
        />
      </Box>

      {/* Результат с улучшенным дизайном */}
      <Box 
        sx={{ 
          width: "100%", 
          display: "flex", 
          justifyContent: "center", 
          mt: "auto",
          p: 1,
          borderRadius: 1.5,
          background: (theme) => `linear-gradient(135deg, ${alpha(theme.palette.success.main, 0.08)} 0%, ${alpha(theme.palette.success.light, 0.05)} 100%)`,
          border: 1,
          borderColor: (theme) => alpha(theme.palette.success.main, 0.2),
        }}
      >
        <Typography
          variant="body2"
          sx={{
            fontWeight: 700,
            fontSize: "1rem",
            color: "success.main",
            letterSpacing: '-0.025em',
          }}
        >
          {formattedResult} ₽
        </Typography>
      </Box>
    </Box>
  );
}

export default CalculationItem;