import { Box, Typography, Divider, Paper, styled } from "@mui/material"
import CalculationItem from "./CalculationItem"
import useMainStore from "../store/store";
import AddCalculationButton from "./buttons/AddCalculationButton";
import DeleteSubgroupButton from "./buttons/DeleteSubgroup";

const SubgroupPaper = styled(Paper)(({ theme }) => ({
    ...theme.typography.body2,
    textAlign: 'center',
    color: theme.palette.text.secondary,
}));

interface SubgroupItemsProps {
    subgroupId: number
}

function SubgroupItem({ subgroupId }: SubgroupItemsProps) {
    const calculations = useMainStore((state) => state.calculations);
    const subgroups = useMainStore((state) => state.subgroups);

    const currSubgroup = subgroups.find(sub => sub.id === subgroupId);
    return (
        <Box key={subgroupId} sx={{ width: 'calc(33% - 8px)', minWidth: 300 }}>
            <SubgroupPaper>
                {/* Заголовок */}
                <Typography variant="h6">
                    {currSubgroup?.title}
                </Typography>
                <DeleteSubgroupButton subgroupId={subgroupId} />
                <Divider sx={{ my: 1 }} />

                {/* Список вычислений */}
                {calculations
                    .filter(calc => calc.subgroupId === subgroupId)
                    .map((calc) => (
                        <CalculationItem
                            key={calc.id}
                            id={calc.id}
                            title={calc.title}
                            expression={calc.expression}
                            result={calc.result}
                        />
                    ))}
                <AddCalculationButton subgroupId={subgroupId} />
            </SubgroupPaper>
        </Box>
    );
}

export default SubgroupItem;