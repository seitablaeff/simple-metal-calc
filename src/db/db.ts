import Dexie, { type EntityTable } from 'dexie';

// глобальные группы (день недели)
interface Group {
    id: string,
    title: string,
    subgroups: Array<Subgroup>
}

// группы вычислений (заказ)
interface Subgroup {
    id: string,
    title: string,
    calculations: Array<Calculation>,
}

// вычисление - выражение, результат и тд.
interface Calculation {
    id: string,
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
    calculations: '++id, title, expression, result',
    subgroups: '++id, title, calculations',
    groups: '++id, title, subgroups',
});

export type { Calculation, Subgroup, Group }
export { db }