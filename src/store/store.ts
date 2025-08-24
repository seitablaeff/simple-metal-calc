import { create } from "zustand";
import type { Calculation, Group, Subgroup } from "../db/db";
import { getAllCalculations, getAllGroups, getAllSubgroups, setDbCalculationTitle, addCalculationToDB, deleteCalculationFromDB } from "../services/dbService";

interface MainStore {
    calculations: Calculation[],
    subgroups: Subgroup[],
    groups: Group[],
    selectedGroupId: number,
    // updateSubgroupTotal: (subgroupId: number) => void,
    setSelectedGroup: (groupId: number) => void, 
    // загружает все
    loadCalculations: () => void,
    loadSubgroups: () => void,
    loadGroups: () => void,
    // меняет название у вычисления по id
    setCalculationTitle: (calculationId: number, new_title: string) => void,
    // добавляет новое вычисление
    addCalculation: (subgroupId: number, title: string, expression: string, result: number) => void,
    // удаляет вычисление
    deleteCalculation: (calculationId: number) => void,
    drawerWidth: number
}

const useMainStore = create<MainStore>((set, get) => ({
    calculations: [],
    subgroups: [],
    groups: [],
    calculationTitle: "Введите вычисление",
    drawerWidth: 240,
    selectedGroupId: 0,
    // updateSubgroupTotal: (subgroupId: number) => {
    //     const currCalculationResults = getSubgroupCalculationsResults(subgroupId);
        
    // },
    setSelectedGroup: (groupId: number) => {
        set({ selectedGroupId: groupId })
    },
    setCalculationTitle: (calculationId: number, newTitle: string) => {
        setDbCalculationTitle(calculationId, newTitle);
        const updatedCalculations = get().calculations.map((calc) =>
            calc.id === calculationId
                ? { ...calc, title: newTitle }  
                : calc                        
        );
        set({ calculations: updatedCalculations });
    },
    addCalculation: async (subgroupId: number, title: string, expression: string, result: number) => {
        const newCalculation = await addCalculationToDB({
            subgroupId,
            title,
            expression,
            result
        });
        // Обновляем состояние после добавления
        await get().loadCalculations();
        await get().loadSubgroups();
    },
    deleteCalculation: async (calculationId: number) => {
        await deleteCalculationFromDB(calculationId);
        // Обновляем состояние после удаления
        await get().loadCalculations();
        await get().loadSubgroups();
    },
    loadCalculations: async () => {
        let new_calculations = await getAllCalculations()
        set({ calculations: new_calculations })
    },
    loadGroups: async () => {
        let new_groups = await getAllGroups()
        set({ groups: new_groups })
        
        // Автоматически выбираем первую группу, если ничего не выбрано
        if (new_groups.length > 0 && get().selectedGroupId === 0) {
            set({ selectedGroupId: new_groups[0].id });
        }
        
        return new_groups;
    },
    loadSubgroups: async () => {
        let new_subgroups = await getAllSubgroups()
        set({ subgroups: new_subgroups })
        return new_subgroups;
    }
}));

export default useMainStore;