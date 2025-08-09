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

const db = new Dexie('CalculationsDatabase') as Dexie & {
    calculations: EntityTable<Calculation, 'id'>
};

db.version(1).stores({
    calculations: '++id, title, expression, result'
});

export type { Calculation }
export { db }