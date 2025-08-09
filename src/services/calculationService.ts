import { create, all } from 'mathjs';
import { db } from '../db/db';

const math = create(all);
const parser = math.parser();

/* возвращает true, если выражение валидно, false в ином случае */
export function isMathValid(expression: string) {
    let result = NaN;

    try {
        result = parser.evaluate(expression)
    }
    catch (error: unknown) {
        console.log(error);
        return false;
    }
    if (!isNaN(result)) {
        return true;
    }
}

/* возвращает вычисленное значение, если валидно, NaN в ином случае */
export function mathEvaluate(expression: string) {
    let result = NaN;
    if (isMathValid(expression)) {
        try {
            result = parser.evaluate(expression)
        }
        catch (error: unknown) {
            console.log(error);
        }

        return Number(result);
    }
}

export async function submitCalculation(
    title: string,
    currExpr: string,
    calcExpr: number,
    setAllCalculations: () => Promise<void>
) {
    await addCalculation(title, currExpr, calcExpr);
    await setAllCalculations();
}

export async function addCalculation(title: string, expression: string, result: number) {
    await db.calculations.add({ title, expression, result });
}
