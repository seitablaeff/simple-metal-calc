import { Box, Typography, Divider, Paper, styled } from "@mui/material"
import CalculationItem from "./CalculationItem"
import useMainStore from "../store/store";
import AddCalculationButton from "./buttons/AddCalculationButton";
import DeleteSubgroupButton from "./buttons/DeleteSubgroup";

const SubgroupPaper = styled(Paper)(({ theme }) => ({
    ...theme.typography.body2,
    textAlign: 'center',
    color: theme.palette.text.secondary,
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    boxShadow: theme.shadows[4],
    borderRadius: theme.spacing(2),
    transition: 'all 0.3s ease-in-out',
    '&:hover': {
        boxShadow: theme.shadows[8],
        transform: 'translateY(-2px)',
    },
}));

interface SubgroupItemsProps {
    subgroupId: number
}

function SubgroupItem({ subgroupId }: SubgroupItemsProps) {
    const calculations = useMainStore((state) => state.calculations);
    const subgroups = useMainStore((state) => state.subgroups);

    const currSubgroup = subgroups.find(sub => sub.id === subgroupId);
    return (
        <Box key={subgroupId} sx={{ height: '100%' }}>
            <SubgroupPaper>
                {/* Заголовок */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', px: 3, pt: 3, pb: 1 }}>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        {currSubgroup?.title}
                    </Typography>
                    <DeleteSubgroupButton subgroupId={subgroupId} />
                </Box>
                <Divider sx={{ my: 2, mx: 2 }} />

                {/* Список вычислений */}
                <Box sx={{ flex: 1, px: 2 }}>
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
                </Box>
                
                <Box sx={{ p: 2, pt: 1 }}>
                    <AddCalculationButton subgroupId={subgroupId}/>
                </Box>
            </SubgroupPaper>
        </Box>
    );
}

export default SubgroupItem;