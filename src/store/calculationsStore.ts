import { create } from 'zustand';
import { db, type Calculation, type Subgroup } from '../db/db';
import { getAllCalculations } from '../db/dbService';
import { initialData } from '../initialData';

interface CalcStoreState {
    calculations: Calculation[];

    // Загрузка всех вычислений
    setCalculations: () => Promise<void>;
    updateCalculations: (id: string, target_field: string, new_data: any) => Promise<void>;

    // Обновление данных по id
    setExpression: (id: string, expression: string) => void;
    setTitle: (id: string, title: string) => void;
    setResult: (id: string, result: number) => void;

    // Получение данных по id
    getTitle: (id: string) => string;
    getExpression: (id: string) => string;
    getResult: (id: string) => number;
}

const useCalcStore = create<CalcStoreState>((set, get) => ({
    calculations: initialData,

    setCalculations: async () => {
        const calculations = await getAllCalculations();
        set({ calculations });
    },

    updateCalculations: async (id: string, target_field: string, new_data: any) => {
        switch (target_field) {
            case "title":
                db.calculations.update(id, { title: new_data });
                break;
            case "expression":
                db.calculations.update(id, { expression: new_data });
                break;
            case "result":
                db.calculations.update(id, { result: new_data });
                break;
        }
    },

    setTitle: (id: string, new_title: string) => {
        const state = get();
        let updatedCaclulations = state.calculations.map(calc =>
            calc.id === id
                ? { ...calc, title: new_title }
                : calc
        )
        set({ calculations: updatedCaclulations })
        state.updateCalculations(id, "title", new_title);
    },

    setExpression: (id: string, new_expression: string) => {
        const state = get();
        let updatedCaclulations = state.calculations.map(calc =>
            calc.id === id
                ? { ...calc, expression: new_expression }
                : calc
        )
        set({ calculations: updatedCaclulations })
        state.updateCalculations(id, "expression", new_expression);
    },

    setResult: (id: string, new_result: number) => {
        const state = get();
        let updatedCaclulations = state.calculations.map(calc =>
            calc.id === id
                ? { ...calc, result: new_result }
                : calc
        )
        set({ calculations: updatedCaclulations })
        state.updateCalculations(id, "result", new_result);
    },

    getTitle: (id: string) => {
        return get().calculations.find(calc => calc.id === id)?.title || '';
    },

    getExpression: (id: string) => {
        return get().calculations.find(calc => calc.id === id)?.expression || '';
    },

    getResult: (id: string) => {
        return get().calculations.find(calc => calc.id === id)?.result || 0;
    }
}));

// Загружаем данные при старте
useCalcStore.getState().setCalculations();

export default useCalcStore ;