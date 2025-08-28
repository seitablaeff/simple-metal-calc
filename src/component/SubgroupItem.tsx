import { Box, Typography, Paper, TextField, Grid, alpha } from "@mui/material";
import CalculationItem from "./CalculationItem";
import useMainStore from "../store/store";
import AddCalculationButton from "./buttons/AddCalculationButton";
import ChangeSubgroupButton from "./buttons/ChangeSubgroupButton";
import { useState } from "react";
import { setDbSubgroupTitle } from "../services/dbService";

interface SubgroupItemsProps {
  subgroupId: number;
}

function SubgroupItem({ subgroupId }: SubgroupItemsProps) {
  const calculations = useMainStore((state) => state.calculations);
  const subgroups = useMainStore((state) => state.subgroups);
  const currSubgroup = subgroups.find((sub) => sub.id === subgroupId);
  const [localTitle, setLocalTitle] = useState(currSubgroup?.title || "");
  const [isTitleFocused, setIsTitleFocused] = useState(false);

  // Сохранение названия
  const handleSaveTitle = async (newTitle: string) => {
    setLocalTitle(newTitle);
    await setDbSubgroupTitle(subgroupId, newTitle);
    setIsTitleFocused(false);
  };

  const handleKeyDownTitle = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      handleSaveTitle(localTitle);
    }
  };

  const total = currSubgroup?.total || 0;
  const displayTotal = new Intl.NumberFormat("ru-RU").format(total);
  const displayTotalWithoutNDS = new Intl.NumberFormat("ru-RU").format((total * 1.06));
  const displayTotalWithNDS = new Intl.NumberFormat("ru-RU").format(total * 1.12);

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        minHeight: 300,
        height: "100%",
      }}
    >
      <Paper
        sx={{
          height: "100%",
          display: "flex",
          flexDirection: "column",
          p: 3,
          borderRadius: 2,
          bgcolor: "background.paper",
          border: "1px solid",
          borderColor: "divider",
          boxShadow: 1,
          transition: "all 0.2s ease",
          "&:hover": {
            boxShadow: 3,
            borderColor: "primary.light",
          },
        }}
      >
        {/* Заголовок + кнопки */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 2,
            gap: 1,
          }}
        >
          <TextField
            value={localTitle}
            onChange={(e) => setLocalTitle(e.target.value)}
            onBlur={() => handleSaveTitle(localTitle)}
            onKeyDown={handleKeyDownTitle}
            onFocus={() => setIsTitleFocused(true)}
            placeholder="Название подгруппы"
            variant="standard"
            sx={{
              fontWeight: 600,
              fontSize: "1.4rem",
              flexGrow: 1,
              "& .MuiInput-root": {
                "&:before, &:after, &:hover:before": {
                  borderBottom: isTitleFocused
                    ? `2px solid ${alpha("#1976d2", 0.6)}`
                    : "1px solid",
                  transition: "border-color 0.2s",
                },
              },
              "& .MuiInput-input": {
                fontSize: "1.4rem",
                fontWeight: 600,
                color: "text.primary",
                py: 0.5,
              },
              "& .MuiInputBase-input::placeholder": {
                color: "text.secondary",
                opacity: 0.5,
              },
            }}
          />
          <ChangeSubgroupButton subgroupId={subgroupId} />
        </Box>

        {/* Сетка с карточками */}
        <Grid container spacing={2} sx={{ flexGrow: 1, mb: 2 }}>
          {calculations
            .filter((calc) => calc.subgroupId === subgroupId)
            .map((calc) => (
              <Grid size={{ xs: 12, sm: 6, md: 6 }} key={calc.id}>
                <CalculationItem
                  id={calc.id}
                  title={calc.title}
                  expression={calc.expression}
                  result={calc.result}
                />
              </Grid>
            ))}
        </Grid>

        {/* Кнопка добавления */}
        <Box sx={{ mb: 2 }}>
          <AddCalculationButton subgroupId={subgroupId} />
        </Box>

        {/* Итоги */}
        <Box
          sx={{
            mt: "auto",
            pt: 2,
            borderTop: 1,
            borderColor: "divider",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
            }}
          >
            <Typography
              variant="h6"
              sx={{
                fontWeight: 600,
                color: "red",
                fontSize: "26px",
              }}
            >
              Итого: {displayTotal} ₽
            </Typography>
          </Box>

          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-end",
              gap: 2,
              mt: 1,
              flexWrap: "wrap",
            }}
          >
            <Typography variant="body2" color="text.secondary" fontSize={14}>
              Без НДС: {displayTotalWithoutNDS} ₽
            </Typography>
            <Typography variant="body2" color="text.secondary" fontSize={14}>
              С НДС: {displayTotalWithNDS} ₽
            </Typography>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}

export default SubgroupItem;