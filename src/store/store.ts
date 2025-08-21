import { create } from "zustand";
import type { Calculation, Group } from "../db/db";
import { getAllCalculations, getAllGroups, setDbCalculationTitle } from "../services/dbService";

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
    groups: Group[]
    // загружает вычисления в calculations
    setAllCalculations: () => void,
    setAllGroups: () => void,
    // меняет название у вычисления по id
    setCalculationTitle: (calculationId: number, new_title: string) => void,
    // addCalculation: () => void,
    // deleteCalculation: () => void,
}

const useMainStore = create<MainStore>((set, get) => ({
    calculations: [],
    groups: [],
    calculationTitle: "Введите вычисление",
    setCalculationTitle: (calculationId: number, newTitle: string) => {
        setDbCalculationTitle(calculationId, newTitle);
        const updatedCalculations = get().calculations.map((calc) =>
            calc.id === calculationId
                ? { ...calc, title: newTitle }  
                : calc                        
        );
        set({ calculations: updatedCalculations });
    },
    setAllCalculations: async () => {
        let new_calculations = await getAllCalculations()
        set({ calculations: new_calculations })
    },
    setAllGroups: async () => {
        let new_groups = await getAllGroups()
        set({ groups: new_groups })
    }
}));

export default useMainStore;