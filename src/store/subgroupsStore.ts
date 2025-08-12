import { create } from "zustand";
import { db, type Subgroup } from "../db/db";
import { getAllSubgroups } from "../db/dbService";

interface SubgroupsState {
    subgroups: Subgroup[];

    setSubgroups: () => Promise<void>;
    setTitle: (id: string, title: string) => void;

    addSubgroup: (new_subgroup: Subgroup) => void;
    deleteSubgroup: (id: string) => void;
    updateSubgroups: (id: string, new_data: any) => void;
}

const useSubsStore = create<SubgroupsState>((set, get) => ({
    subgroups: [],
    setSubgroups: async () => {
        const subgroups = await getAllSubgroups();
        set({ subgroups });
    },
    updateSubgroups: async (id: string, new_data: any) => {
        if(typeof new_data === "string"){
            db.subgroups.update(id, {title: new_data});
        }

        db.subgroups.update(id, {calculations: new_data})
    },
    // добавить группу в состояние и бд
    addSubgroup: (new_subgroup) => {
        const state = get();
        const updated = [...state.subgroups, new_subgroup];
        set({ subgroups: updated });
        db.subgroups.add(new_subgroup);
    },
    // удалить группу из состояния и бд
    deleteSubgroup: (id: string) => {
        const state = get();
        const updated = state.subgroups.filter(sub => sub.id !== id)
        set({ subgroups: updated });
        db.subgroups.delete(id);
    },
    setTitle: (id: string, new_title: string) => {
        const state = get();
        let updatedCaclulations = state.subgroups.map(sub =>
            sub.id === id
                ? { ...sub, title: new_title }
                : sub
        )
        set({ subgroups: updatedCaclulations })
        state.updateSubgroups(id, new_title);
    },
}));

export default useSubsStore;