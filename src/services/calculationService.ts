import { create, all } from 'mathjs';

const math = create(all);
const parser = math.parser();

export function mathEvaluate(expression: string): number {
    if (!expression.trim()) return NaN;
    const normalizedExpression = expression.replace(/,/g, '.');

    try {
        const result = parser.evaluate(normalizedExpression);
        const num = Number(result);
        if (isNaN(num)) return NaN;
        return Math.round(num * 100) / 100;
    } catch (error) {
        return NaN;
    }
}