import { create } from 'zustand';
import parser from './parser';
// import { db } from '../utils/db';


interface CalcStoreState {
    currExpr: string,
    calcExpr: number,    
    title: string,
    setCurrExpr: (n: string) => void,
    setTitle: (n: string) => void,
    setAllCalculations: () => void,
}

const useCalcStore = create<CalcStoreState>((set) => ({
    currExpr: "2+2",
    calcExpr: 0,
    prevCalcExpr: 0,
    title: "",
    setAllCalculations: () => {
        const calculations = 12;
    },
    setTitle: (n: string) => {
        set({title: n})
    },
    setCurrExpr: (n: string) => {
        let result = NaN;
        try{
            result = parser.evaluate(n); 
        }
        catch(error){
            console.log(error);
        }

        if(!isNaN(result)){
            set({calcExpr: result})
        }
        set({currExpr: n})
    }}
));

export default useCalcStore