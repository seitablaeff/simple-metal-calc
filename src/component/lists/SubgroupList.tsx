import { Box, Typography, Button, Paper } from "@mui/material";
import useMainStore from "../../store/store";
import SubgroupItem from "../SubgroupItem";
import { addSubgroupToDb } from "../../services/dbService";
import { useState } from "react";

function SubgroupList() {
  const subgroups = useMainStore((state) => state.subgroups);
  const selectedGroupId = useMainStore((state) => state.selectedGroupId);
  const [isAdding, setIsAdding] = useState(false);

  const selectedSubgroups = subgroups.filter((sub) => sub.groupId === selectedGroupId);

  const handleAddSubgroup = async () => {
    if (!selectedGroupId) return;

    const title = prompt("Введите название подгруппы:", "Новая подгруппа");
    if (!title?.trim()) return;

    setIsAdding(true);
    try {
      await addSubgroupToDb({
        groupId: selectedGroupId,
        title: title.trim(),
        total: 0,
      });
      // store перезагрузится через loadSubgroups в addCalculation или напрямую
    } catch (error) {
      console.error("Не удалось добавить подгруппу", error);
    } finally {
      setIsAdding(false);
    }
  };

  // Пустое состояние
  if (selectedSubgroups.length === 0) {
    return (
      <Box sx={{ p: 3, textAlign: "center", color: "text.secondary" }}>
        <Typography variant="h6" gutterBottom>
          Нет подгрупп
        </Typography>
        <Typography variant="body2" sx={{ mb: 2 }}>
          Добавьте первую подгруппу, чтобы начать расчёты
        </Typography>
        <Button
          variant="outlined"
          size="small"
          onClick={handleAddSubgroup}
          disabled={isAdding}
        >
          + Добавить подгруппу
        </Button>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: {
          xs: "1fr",
          sm: "repeat(2, 1fr)", // Максимум 2 подгруппы в строке
          md: "repeat(2, 1fr)", // Максимум 2 подгруппы в строке
          lg: "repeat(2, 1fr)", // Максимум 2 подгруппы в строке
        },
        gap: { xs: 2, sm: 3 },
        width: "100%",
        pb: 2,
      }}
    >
      {selectedSubgroups.map((subgroup) => (
        <Paper
          key={subgroup.id}
          sx={{
            height: "100%",
            display: "flex",
            flexDirection: "column",
            borderRadius: 2,
            overflow: "hidden",
            boxShadow: 1,
            transition: "box-shadow 0.2s ease",
            "&:hover": {
              boxShadow: 2,
            },
          }}
          elevation={0}
        >
          <SubgroupItem subgroupId={subgroup.id} />
        </Paper>
      ))}

      {/* Кнопка "Добавить подгруппу" как карточка */}
      <Paper
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: "2px dashed",
          borderColor: "divider",
          borderRadius: 2,
          bgcolor: "background.default",
          cursor: "pointer",
          "&:hover": {
            borderColor: "primary.main",
            bgcolor: "action.hover",
          },
        }}
        onClick={handleAddSubgroup}
      >
        <Box sx={{ textAlign: "center", p: 2 }}>
          <Typography variant="h6" color="text.secondary">
            +
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Добавить
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
}

export default SubgroupList;