import { db } from './db';

export async function getAllCalculations() {
  return await db.calculations.toArray();
}

export async function deleteAllCalculations() {
    return await db.calculations.clear();
}