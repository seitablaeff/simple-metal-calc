import { create } from 'zustand';
import type { Calculation, Subgroup } from '../db/db';
import { getAllCalculations } from '../db/dbService';
import { initialData } from '../initialData';

interface CalcStoreState {
  calculations: Calculation[];

  // Загрузка всех вычислений
  setCalculations: () => Promise<void>;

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

  setTitle: (id: string, title: string) => {
    // const state = get();
    // const updated = state.calculations.map(calc =>
    //   calc.id === id ? { ...calc, title } : calc
    // );
    // set({ calculations: updated });
  },

  setExpression: (id: string, expression: string) => {
    // const state = get();
    // const updated = state.calculations.map(calc =>
    //   calc.id === id ? { ...calc, expression } : calc
    // );
    // set({ calculations: updated });
  },

  setResult: (id: string, result: number) => {
    // const state = get();
    // const updated = state.calculations.map(calc =>
    //   calc.id === id ? { ...calc, result } : calc
    // );
    // set({ calculations: updated });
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

// --- Второй store ---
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
useCalcStore.getState().setCalculations();

export { useCalcStore, useSubsStore };