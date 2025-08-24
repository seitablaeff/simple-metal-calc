import { create, all } from 'mathjs';

const math = create(all);
const parser = math.parser();

export function mathEvaluate(expression: string): number {
    try {
        const result = parser.evaluate(expression);
        const num = Number(result);
        if (isNaN(num)) return NaN;
        return Math.round(num * 100) / 100;
    } catch (error) {
        return NaN;
    }
}