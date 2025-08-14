import { create } from "zustand";
import { db, type Group } from "../db/db";
import { getAllGroups } from "../db/dbService";

interface GroupsState {
    groups: Group[];

    setGroups: () => Promise<void>;
    setTitle: (id: string, title: string) => void;

    addGroup: (new_group: Group) => void;
    deleteGroup: (id: string) => void;
    updateGroups: (id: string, new_data: any) => void;
}

const useGroupStore = create<GroupsState>((set, get) => ({
    groups: [],
    setGroups: async () => {
        const groups = await getAllGroups();
        set({ groups });
    },
    updateGroups: async (id: string, new_data: any) => {
        if (typeof new_data === "string") {
            db.groups.update(id, { title: new_data });
        }

        db.groups.update(id, { subgroups: new_data });
    },
    // добавить группу в состояние и бд
    addGroup: (new_group) => {
        const state = get();
        const updated = [...state.groups, new_group];
        set({ groups: updated });
        db.groups.add(new_group);
    },
    // удалить группу из состояния и бд
    deleteGroup: (id: string) => {
        const state = get();
        const updated = state.groups.filter(group => group.id !== id);
        set({ groups: updated });
        db.groups.delete(id);
    },
    setTitle: (id: string, new_title: string) => {
        const state = get();
        const updatedGroups = state.groups.map(group =>
            group.id === id
                ? { ...group, title: new_title }
                : group
        );
        set({ groups: updatedGroups });
        state.updateGroups(id, new_title);
    },
}));

export default useGroupStore;