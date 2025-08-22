import { Box, Typography, Divider, Paper, styled } from "@mui/material";
import CalculationItem from "../CalculationItem";
import useMainStore from "../../store/store";
import ChangeSubgroupButton from "../buttons/ChangeSubgroupButton";
import AddCalculationButton from "../buttons/AddCalculationButton";
import SubgroupItem from "../SubgroupItem"

// TODO FE убрать SubgroupItem paper в отдельный элемент или вернутся к дефолтным стилям
// const SubgroupItem = styled(Paper)(({ theme }) => ({
//     ...theme.typography.body2,
//     textAlign: 'center',
// }));

// TODO BE подготовить initialData по группам, подгруппам и вычислениям
// TODO BE удалить весь мусор с компонентов
// const allSubgroups = [
//     { id: "1", groupId: 1, title: "Заказ 1" },
//     { id: "2", groupId: 1, title: "Заказ 2" },
//     { id: "3", groupId: 1, title: "Заказ 3" },
// ]

// interface Calculation {
//     id: string,
//     subgroupId: string,
//     title: string,
//     expression: string,
//     result: number,
// }

// const allCalculations = [
//     { id: "1", subgroupId: 1, title: "Материал", expression: "1+1+1", result: 3 },
//     { id: "2", subgroupId: 1, title: "Работа", expression: "2+2+2", result: 6 },
//     { id: "3", subgroupId: 2, title: "Материал", expression: "3+3+3", result: 9 },
//     { id: "4", subgroupId: 2, title: "Работа", expression: "4+4+4", result: 12 },
//     { id: "5", subgroupId: 3, title: "Материал", expression: "5+5+5", result: 15 },
//     { id: "6", subgroupId: 3, title: "Работа", expression: "6+6+6", result: 18 },
// ]

function SubgroupList() {
    const subgroups = useMainStore((state) => state.subgroups);
    
    return (
        <>
            {subgroups.map((item) => (
                <Box key={item.id} sx={{ width: 'calc(33% - 8px)', minWidth: 300, position: 'relative' }}>
                    <SubgroupItem subgroupId={item.id} />
                </Box>
            ))}
        </>
    );
}

export default SubgroupList;