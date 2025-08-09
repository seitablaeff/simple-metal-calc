import { create } from 'zustand';
import type { Calculation, Subgroup } from '../db/db';
import { isMathValid, mathEvaluate } from '../services/calculationService';
import { getAllCalculations } from '../db/dbService';

interface CalcStoreState {
    currExpr: string;
    calcExpr: number;
    title: string;
    allExpr: Calculation[]; // delete
    setCurrExpr: (n: string) => void;
    setTitle: (n: string) => void;
    setAllCalculations: () => Promise<void>; // delete
}

const useCalcStore = create<CalcStoreState>((set) => ({
    currExpr: '2+2',
    calcExpr: 4,
    title: '',
    allExpr: [],
    setAllCalculations: async () => {
        const calculations = await getAllCalculations();
        set({ allExpr: calculations });
    },
    setTitle: (newTitle: string) => {
        set({ title: newTitle });
    },
    setCurrExpr: (expression: string) => {
        set({ currExpr: expression });
        if (isMathValid(expression)) {
            set({ calcExpr: mathEvaluate(expression) });
        }
    },
}));

interface SubgroupsState {
    Subgroups: Subgroup[];
    currSubgroup: unknown;
    setCurrSubgroup: (subgroup: Subgroup) => void;
}

const useSubsStore = create<SubgroupsState>((set) => ({
    Subgroups: [],
    currSubgroup: "",
    setCurrSubgroup: (subgroup: Subgroup) => {
        set({ currSubgroup: subgroup });
    }
}));

// Загружаем данные при старте
useCalcStore.getState().setAllCalculations();

export { useCalcStore, useSubsStore };