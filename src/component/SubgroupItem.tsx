import { Box, Typography, Paper, styled, TextField, Grid } from "@mui/material";
import CalculationItem from "./CalculationItem";
import useMainStore from "../store/store";
import AddCalculationButton from "./buttons/AddCalculationButton";
import ChangeSubgroupButton from "./buttons/ChangeSubgroupButton";
import { useState } from "react";
import { setDbSubgroupTitle } from "../services/dbService";

const SubgroupPaper = styled(Paper)(({ theme }) => ({
  ...theme.typography.body2,
  textAlign: "center",
  color: theme.palette.text.secondary,
  height: '100%', // Добавь сюда, если не работает
  display: 'flex',
  flexDirection: 'column',
}));

interface SubgroupItemsProps {
  subgroupId: number;
}

function SubgroupItem({ subgroupId }: SubgroupItemsProps) {
  const calculations = useMainStore((state) => state.calculations);
  const subgroups = useMainStore((state) => state.subgroups);
  const currSubgroup = subgroups.find((sub) => sub.id === subgroupId);
  const [localTitle, setLocalTitle] = useState(currSubgroup?.title || "");

  // Сохранение названия
  const handleSaveTitle = async (newTitle: string) => {
    setLocalTitle(newTitle);
    await setDbSubgroupTitle(subgroupId, newTitle);
  };

  const handleKeyDownTitle = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      handleSaveTitle(localTitle);
    }
  };

  const displayTotal = new Intl.NumberFormat("ru-RU").format(currSubgroup?.total || 0);
  const displayTotalWithoutNDS = new Intl.NumberFormat("ru-RU").format((currSubgroup?.total || 0) * 1.06);
  const displayTotalWithNDS = new Intl.NumberFormat("ru-RU").format((currSubgroup?.total || 0) * 1.12);

  return (
    <Box
      key={subgroupId}
      sx={{
        display: "flex",
        flexDirection: "column",
        minHeight: 200,
      }}
    >
      <SubgroupPaper
        sx={{ height: "100%", display: "flex", flexDirection: "column", p: 2 }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 2,
          }}
        >
          <TextField
            value={localTitle}
            onChange={(e) => setLocalTitle(e.target.value)}
            onBlur={() => handleSaveTitle(localTitle)}
            onKeyDown={handleKeyDownTitle}
          ></TextField>
          <ChangeSubgroupButton subgroupId={subgroupId} />
        </Box>
        {/* <Divider sx={{ my: 2 }} /> */}
        
        <Grid container spacing={2} sx={{ flexGrow: 1 }}>
          {calculations
            .filter((calc) => calc.subgroupId === subgroupId)
            .map((calc) => (
              <Grid size={4} key={calc.id}>
                <CalculationItem
                  id={calc.id}
                  title={calc.title}
                  expression={calc.expression}
                  result={calc.result}
                />
              </Grid>
            ))}
        </Grid>

        <Box sx={{ mt: "auto" }}>
          <AddCalculationButton subgroupId={subgroupId} />
        </Box>
        <Box
          sx={{
            width: "100%",
            display: "flex",
            justifyContent: "flex-end",
            pt: 2,
          }}
        >
          <Typography variant="body2" color="red" fontSize={25}>
            Всего:{" "}
            {displayTotal} ₽
          </Typography>
        </Box>
        <Box
          sx={{
            width: "100%",
            display: "flex",
            justifyContent: "flex-end",
            pt: 1,
          }}
        >
          <Typography variant="body2" color="text.secondary" fontSize={16}>
            Без НДС:{" "}
            {(displayTotalWithoutNDS)} ₽
          </Typography>
        </Box>
        <Box
          sx={{
            width: "100%",
            display: "flex",
            justifyContent: "flex-end",
            pt: 1,
          }}
        >
          <Typography variant="body2" color="text.secondary" fontSize={16}>
            С НДС: {(displayTotalWithNDS)} ₽
          </Typography>
        </Box>
      </SubgroupPaper>
    </Box>
  );
}

export default SubgroupItem;
