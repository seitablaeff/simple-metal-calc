import Dexie, { type EntityTable } from 'dexie';

// глобальные группы (день недели)
interface Group {
    id: string,
    title: string,
}

// группы вычислений (заказ)
interface Subgroup {
    id: string,
    groupId: string,
    title: string
}

// вычисление - выражение, результат и тд.
interface Calculation {
    id: string,
    subgroupId: string,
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
    subgroups: '++id, groupId, title',
    groups: '++id, title',
});

export type { Calculation, Subgroup, Group }
export { db }