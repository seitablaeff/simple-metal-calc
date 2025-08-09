import { db } from './db';

export async function getAllCalculations() {
  return await db.calculations.toArray();
}

export async function deleteAllCalculations() {
    return await db.calculations.clear();
}

export async function getAllSubgrops() {
  return await db.subgroups.toArray();  
}

export async function deleteAllSubgrops() {
  return await db.subgroups.clear()  
}