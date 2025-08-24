import Dexie, { type EntityTable } from 'dexie';

// глобальные группы (день недели)
interface Group {
    id: number,
    title: string,
}

type NewGroup = Omit<Group, 'id'>;

// группы вычислений (заказ)
interface Subgroup {
    id: number,
    groupId: number,
    title: string,
    total: number
}

type NewSubgroup = Omit<Subgroup, 'id'>;

// вычисление - выражение, результат и тд.
interface Calculation {
    id: number,
    subgroupId: number,
    title: string,
    expression: string,
    result: number,
}

const db = new Dexie('CalculatorDatabase') as Dexie & {
    calculations: EntityTable<Calculation, 'id'>,
    subgroups: EntityTable<Subgroup, 'id'>,
    groups: EntityTable<Group, 'id'>
};

db.version(1).stores({
    calculations: '++id, subgroupId, title, expression, result',
    subgroups: '++id, groupId, title, total',
    groups: '++id, title',
});

export type { Calculation, Subgroup, Group, NewGroup, NewSubgroup }
export { db }