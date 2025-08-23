import { create } from "zustand";
import type { Calculation, Group, Subgroup } from "../db/db";
import { getAllCalculations, getAllGroups, getAllSubgroups, setDbCalculationTitle, addCalculationToDB, deleteCalculationFromDB } from "../services/dbService";

interface MainStore {
    // groups: Group[],
    // currentGroupId: string,

    // addGroup: () => void,
    // deleteGroup: () => void,

    // addSubgroup: () => void,
    // deleteSubgroup: () => void,
    // TODO функция setCalculation должна обновлять вычислять и обновлять результат в компоненте и в бд  
    // setCalculation: () => void,
    // TODO функция setExpression должна обновлять выражение и в компоненте, и в бд
    // все вычисления, взятые из бд
    calculations: Calculation[],
    subgroups: Subgroup[],
    groups: Group[],
    selectedGroupId: number,
    setSelectedGroup: (groupId: number) => void, 
    // загружает вычисления в calculations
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
    },
    deleteCalculation: async (calculationId: number) => {
        await deleteCalculationFromDB(calculationId);
        // Обновляем состояние после удаления
        await get().loadCalculations();
    },
    loadCalculations: async () => {
        let new_calculations = await getAllCalculations()
        set({ calculations: new_calculations })
    },
    loadGroups: async () => {
        let new_groups = await getAllGroups()
        set({ groups: new_groups })
        return new_groups;
    },
    loadSubgroups: async () => {
        let new_subgroups = await getAllSubgroups()
        set({ subgroups: new_subgroups })
        return new_subgroups;
    }
}));

export default useMainStore;