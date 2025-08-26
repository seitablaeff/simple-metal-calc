import { Box, Typography, Paper, IconButton, Collapse } from "@mui/material";
import CalculationItem from "./CalculationItem";
import useMainStore from "../store/store";
import AddIcon from "@mui/icons-material/Add";
import { useState } from "react";
import { setDbSubgroupTitle } from "../services/dbService";
import ChangeSubgroupButton from "./buttons/ChangeSubgroupButton";
import { alpha } from "@mui/material/styles";

interface SubgroupItemProps {
  subgroupId: number;
}

function SubgroupItem({ subgroupId }: SubgroupItemProps) {
  const calculations = useMainStore((state) => state.calculations);
  const subgroups = useMainStore((state) => state.subgroups);
  const currSubgroup = subgroups.find((sub) => sub.id === subgroupId);
  const [localTitle, setLocalTitle] = useState(currSubgroup?.title || "Без названия");
  const [showDetails, setShowDetails] = useState(false);

  const handleSaveTitle = async (newTitle: string) => {
    const trimmed = newTitle.trim();
    if (!trimmed) return;
    setLocalTitle(trimmed);
    await setDbSubgroupTitle(subgroupId, trimmed);
  };

  const handleBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    handleSaveTitle(e.currentTarget.textContent || "Без названия");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      (e.target as HTMLDivElement).blur();
    }
  };

  const filteredCalculations = calculations.filter((calc) => calc.subgroupId === subgroupId);
  const total = currSubgroup?.total || 0;

  return (
    <Paper
      sx={{
        p: 3,
        borderRadius: 3,
        background: (theme) => `linear-gradient(135deg, ${theme.palette.background.paper} 0%, ${theme.palette.background.default} 100%)`,
        boxShadow: (theme) => `0 2px 12px ${theme.palette.common.black}08`,
        display: "flex",
        flexDirection: "column",
        height: "100%",
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        border: 1,
        borderColor: 'divider',
        position: 'relative',
        overflow: 'hidden',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          background: (theme) => `linear-gradient(90deg, ${theme.palette.primary.main}, ${theme.palette.secondary.main})`,
          opacity: 0.7,
        },
        "&:hover": {
          boxShadow: (theme) => `0 8px 25px ${theme.palette.common.black}12`,
          transform: 'translateY(-2px)',
          borderColor: (theme) => alpha(theme.palette.primary.main, 0.3),
        },
      }}
    >
      {/* Заголовок с редактированием */}
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
        <Box
          component="span"
          contentEditable
          suppressContentEditableWarning
          sx={{
            fontWeight: 700,
            fontSize: "1.25rem",
            color: "text.primary",
            px: 1.5,
            py: 0.75,
            borderRadius: 2,
            outline: "none",
            cursor: "text",
            userSelect: "text",
            transition: "all 0.2s ease",
            "&:focus, &:hover": {
              bgcolor: (theme) => alpha(theme.palette.primary.main, 0.08),
              color: "primary.main",
            },
          }}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          onClick={(e) => e.stopPropagation()}
        >
          {localTitle}
        </Box>
        <ChangeSubgroupButton subgroupId={subgroupId} />
      </Box>

      {/* Разделитель с градиентом */}
      <Box 
        sx={{ 
          height: 1, 
          my: 2,
          background: (theme) => `linear-gradient(90deg, transparent 0%, ${theme.palette.divider} 50%, transparent 100%)`,
          opacity: 0.6,
        }} 
      />

      {/* Список вычислений в сетке */}
      <Box sx={{ flexGrow: 1 }}>
        {filteredCalculations.length === 0 ? (
          <Box 
            sx={{ 
              py: 4, 
              textAlign: "center",
              color: 'text.secondary',
              opacity: 0.7,
            }}
          >
            <Typography variant="body2" sx={{ mb: 1 }}>
              Нет вычислений
            </Typography>
            <Typography variant="caption" sx={{ opacity: 0.6 }}>
              Добавьте первое вычисление
            </Typography>
          </Box>
        ) : (
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)", // Максимум 3 вычисления в строке
              gap: 1,
              width: "100%",
            }}
          >
            {filteredCalculations.map((calc) => (
              <CalculationItem
                key={calc.id}
                id={calc.id}
                title={calc.title}
                expression={calc.expression}
                result={calc.result}
              />
            ))}
          </Box>
        )}
      </Box>

      {/* Кнопка "Добавить" с улучшенным дизайном */}
      <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
        <IconButton
          size="small"
          color="primary"
          onClick={() =>
            useMainStore
              .getState()
              .addCalculation(subgroupId, "Новое вычисление", "0", 0)
          }
          sx={{
            width: 40,
            height: 40,
            border: "2px dashed",
            borderColor: "primary.main",
            bgcolor: (theme) => alpha(theme.palette.primary.main, 0.05),
            color: "primary.main",
            transition: "all 0.3s ease",
            "&:hover": {
              bgcolor: "primary.main",
              color: "white",
              borderColor: "primary.main",
              transform: "scale(1.1)",
              boxShadow: (theme) => `0 4px 15px ${alpha(theme.palette.primary.main, 0.3)}`,
            },
          }}
        >
          <AddIcon fontSize="small" />
        </IconButton>
      </Box>

      {/* Итог с улучшенным дизайном */}
      <Box
        sx={{
          pt: 1.5,
          mt: 1.5,
          borderTop: "1px solid",
          borderColor: (theme) => alpha(theme.palette.divider, 0.5),
          opacity: 0.9,
          position: 'relative',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 1,
            background: (theme) => `linear-gradient(90deg, transparent 0%, ${theme.palette.primary.main}20 50%, transparent 100%)`,
          },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            p: 1,
            borderRadius: 2,
            background: (theme) => `linear-gradient(135deg, ${alpha(theme.palette.success.main, 0.08)} 0%, ${alpha(theme.palette.success.light, 0.05)} 100%)`,
            border: 1,
            borderColor: (theme) => alpha(theme.palette.success.main, 0.2),
          }}
        >
          <Typography
            variant="body2"
            sx={{
              fontWeight: 600,
              color: 'text.secondary',
              fontSize: '0.75rem',
            }}
          >
            Итого:
          </Typography>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              fontSize: "1.125rem",
              color: "success.main",
              textAlign: "right",
              letterSpacing: '-0.025em',
            }}
          >
            {new Intl.NumberFormat("ru-RU").format(total)} ₽
          </Typography>
        </Box>

        {/* Опционально: детали (НДС) — раскрываются по клику */}
        <Box
          sx={{
            textAlign: "center",
            mt: 1.5,
            "&:hover": { cursor: "pointer" },
          }}
          onClick={() => setShowDetails(!showDetails)}
        >
          <Typography 
            variant="caption" 
            sx={{
              color: 'text.secondary',
              opacity: 0.7,
              transition: 'all 0.2s ease',
              '&:hover': {
                opacity: 1,
                color: 'primary.main',
              },
            }}
          >
            {showDetails ? "Скрыть детали" : "Показать детали"}
          </Typography>
          <Collapse in={showDetails} timeout="auto" unmountOnExit>
            <Box sx={{ mt: 1, p: 1, bgcolor: 'background.paper', borderRadius: 1 }}>
              <Typography variant="caption" color="text.secondary" component="div" sx={{ mb: 0.5 }}>
                Без НДС: {new Intl.NumberFormat("ru-RU").format(total / 1.06)} ₽
              </Typography>
              <Typography variant="caption" color="text.secondary" component="div">
                С НДС: {new Intl.NumberFormat("ru-RU").format(total * 1.12)} ₽
              </Typography>
            </Box>
          </Collapse>
        </Box>
      </Box>
    </Paper>
  );
}

export default SubgroupItem;