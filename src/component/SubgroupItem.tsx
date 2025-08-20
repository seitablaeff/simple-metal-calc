// import { Box, Typography, Divider, Paper, styled } from "@mui/material"
// import CalculationItem from "./CalculationItem"
// import { getAllCalculations } from "../db/dbService";

// // const SubgroupItem = styled(Paper)(({ theme }) => ({
// //     ...theme.typography.body2,
// //     textAlign: 'center',
// //     color: theme.palette.text.secondary,
// // }));

// async function getSubgroupCalculations(subgroupId: string) {
//     return getAllCalculations()
// }

// interface SubgroupItemsProps {
//     subgroupId: string
// }

// function SubgroupItem({subgroupId} : SubgroupItemsProps) {
//     return (
//         <Box key={subgroupId} sx={{ width: 'calc(33% - 8px)', minWidth: 300 }}>
//         <SubgroupItem>
//             <Typography variant="h6">{subgroupId.title}</Typography>
//             <Divider sx={{ my: 1 }} />
//             Все вычисления
//             {allCalculations
//                 .filter(calc => calc.subgroupId === Number(item.id))
//                 .map((calc) => (
//                     <CalculationItem id={calc.id} title={calc.title} expression={calc.expression} result={calc.result} />
//                 ))}
//         </SubgroupItem>
//     </Box>
//     );
// }