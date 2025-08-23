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
                    <DeleteSubgroupButton subgroupId={subgroupId} />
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

                <Box sx={{ mt: 'auto', pt: 2 }}>
                    <AddCalculationButton subgroupId={subgroupId} />
                </Box>
            </SubgroupPaper>
        </Box>
    );
}

export default SubgroupItem;