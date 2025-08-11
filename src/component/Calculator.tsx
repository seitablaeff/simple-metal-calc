// import TextField from '@mui/material/TextField';
// import { Box, Button, Stack } from '@mui/material';
// import React, { type KeyboardEvent } from 'react';
// import { addCalculation, submitCalculation } from '../services/calculationService';
// import { useCalcStore } from '../store/store';
// import { allowInput } from '../utils/utils';

// function Calculator({ id: string }) {
//     const getTitle = useCalcStore((state) => state.getTitle);
//     const getExpression = useCalcStore((state) => state.getExpression);
//     const getResult = useCalcStore((state) => state.getResult);

//     const handleChangeExpression = (event: React.ChangeEvent<HTMLInputElement>) => {
//         const inputValue = event.target.value;
//         if (allowInput(getExpression(id), inputValue)) {
//             setCurrExpr(inputValue);
//         }
//     }

//     const handleKeyDown = async (event: KeyboardEvent<HTMLInputElement>) => {
//         if (event.key === 'Enter') {
//             await addCalculation(title, currExpr, calcExpr);
//             await setAllCalculations();
//         }
//     };

//     return (
//         <>
//             <TextField
//                 fullWidth
//                 size="small"
//                 variant="outlined"
//                 label="Выражение"
//                 value={currExpr}
//                 onChange={handleChangeExpression}
//                 onKeyDown={handleKeyDown} /><Box sx={{
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'space-between',
//                     gap: 1
//                 }}>
//                 <Box component="span" sx={{
//                     fontFamily: 'monospace',
//                     fontSize: '0.9rem',
//                     color: 'text.secondary',
//                     overflow: 'hidden',
//                     textOverflow: 'ellipsis'
//                 }}>
//                     = {calcExpr}
//                 </Box>

//                 <Button
//                     variant="outlined"
//                     size="small"
//                     onClick={() => submitCalculation(title, currExpr, calcExpr, setAllCalculations)}
//                     sx={{
//                         flexShrink: 0,
//                         textTransform: 'none',
//                         px: 1.5
//                     }}
//                 >
//                     Сохранить
//                 </Button>
//             </Box>
//         </>
//     );
// }

// export default Calculator;