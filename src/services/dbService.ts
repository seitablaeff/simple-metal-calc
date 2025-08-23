import { db, type NewCalculation, type NewGroup, type NewSubgroup } from '../db/db';

// вычисления
// достать Все вычисления
export async function getCalcultion(calculationId: string) {
  return await db.calculations.where('id').equals(calculationId);
}
// обновить название в бд
export async function setDbCalculationTitle(calculationId: number, newTitle: string) {
  return await db.calculations.update(calculationId, { title: newTitle })
}

export async function addCalculationToDb(new_calculation: NewCalculation) {
  return await db.calculations.add(new_calculation);
}

export async function deleteCalculationFromDb(calculationId: number) {
  await db.transaction('rw', db.subgroups, db.calculations, async () => {
    // Удалить подгруппу
    await db.subgroups.delete(calculationId);
  });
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

export async function addSubgroupToDb(new_subgroup: NewSubgroup) {
  return await db.subgroups.add(new_subgroup);
}

export async function deleteSubgroupFromDb(subgroupId: number) {
  await db.transaction('rw', db.subgroups, db.calculations, async () => {
    // удалить вычисления подгруппы
    await db.calculations.where('subgroupId').equals(subgroupId).delete();
    // Удалить подгруппу
    await db.subgroups.delete(subgroupId);
  });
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

// нужно также удалить все подгруппы и группы, связанные с группой
export async function deleteGroupFromDb(groupId: number) {
  await db.transaction('rw', db.groups, db.subgroups, db.calculations, async () => {
    // Найти все подгруппы группы
    const subgroupsDb = await db.subgroups.where('groupId').equals(groupId);
    const subgroupsArray = await subgroupsDb.toArray();

    // Получить id подгрупп для удаления вычислений
    const subgroupIds = subgroupsArray.map(sub => sub.id);

    // Удалить все вычисления этих подгрупп
    if (subgroupIds.length > 0) {
      await db.calculations.where('subgroupId').anyOf(...subgroupIds).delete();
    }

    // Удалить подгруппы
    await subgroupsDb.delete();
    // Удалить саму группу
    await db.groups.delete(groupId);
  });
}