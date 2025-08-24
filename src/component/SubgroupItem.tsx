import { Box, Typography, Divider, Paper, styled } from "@mui/material"
import CalculationItem from "./CalculationItem"
import useMainStore from "../store/store";
import AddCalculationButton from "./buttons/AddCalculationButton";
import ChangeSubgroupButton from "./buttons/ChangeSubgroupButton";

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
        <Box
            key={subgroupId}
            sx={{
                display: 'flex',
                flexDirection: 'column',
                minHeight: 200,
            }}
        >
            <SubgroupPaper sx={{ height: '100%', display: 'flex', flexDirection: 'column', p: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Typography variant="h6">{currSubgroup?.title}</Typography>
                    <ChangeSubgroupButton subgroupId={subgroupId} />
                </Box>
                <Divider sx={{ my: 2 }} />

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

                <Box sx={{ mt: 'auto' }}>
                    <AddCalculationButton subgroupId={subgroupId} />
                </Box>
                <Box sx={{ width: "100%", display: "flex", justifyContent: "flex-end", pt: 2 }}>
                    <Typography
                        variant="body2"
                        color="red"
                        fontSize={25}
                    >
                        Всего: {new Intl.NumberFormat('ru-RU').format(currSubgroup?.total || 0)} ₽
                    </Typography>
                </Box>
                <Box sx={{ width: "100%", display: "flex", justifyContent: "flex-end", pt: 1 }}>
                    <Typography
                        variant="body2"
                        color="text.secondary"
                        fontSize={16}
                    >
                        С НДС: {new Intl.NumberFormat('ru-RU').format((currSubgroup?.total || 0) * 1.12)} ₽
                    </Typography>
                </Box>
                <Box sx={{ width: "100%", display: "flex", justifyContent: "flex-end", pt: 1 }}>
                    <Typography
                        variant="body2"
                        color="text.secondary"
                        fontSize={16}
                    >
                        Без НДС: {new Intl.NumberFormat('ru-RU').format((currSubgroup?.total || 0) * 1.06)} ₽
                    </Typography>
                </Box>
            </SubgroupPaper>
        </Box>
    );
}

export default SubgroupItem;