import { db, type NewGroup } from '../db/db';

// вычисления
// достать Все вычисления
export async function getCalcultion(calculationId: string){
  return await db.calculations.where('id').equals(calculationId);
}
// обновить название в бд
export async function setDbCalculationTitle(calculationId: number, newTitle: string) {
  return await db.calculations.update(calculationId, {title: newTitle})
}

export async function getAllCalculations() {
  return await db.calculations.toArray();
}

export async function deleteAllCalculations() {
    return await db.calculations.clear();
}

// подгруппы
// достать Все подгруппы
export async function getAllSubgroups() {
  return await db.subgroups.toArray();  
}

export async function deleteAllSubgroups() {
  return await db.subgroups.clear()  
}

// группы
// достать Все группы
export async function getAllGroups() {
  return await db.groups.toArray();  
}

export async function deleteAllGroups() {
  return await db.groups.clear()  
}

export async function addGroupToDb(new_group: NewGroup) {
  return await db.groups.add(new_group);
}