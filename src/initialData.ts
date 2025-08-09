import type { Calculation } from "./db/db";

export const initialData: Calculation[] = [
    {
        id: '1',
        title: 'Первое вычисление',
        expression: '2 + 3 * 4',
        result: 14,
    },
    {
        id: '2',
        title: 'Проценты',
        expression: '100 + 20%',
        result: 120,
    },
    {
        id: '3',
        title: 'Скобки',
        expression: '(5 + 5) * 2',
        result: 20,
    },
    {
        id: '4',
        title: 'Деление',
        expression: '10 / 3',
        result: 3.333,
    },
];