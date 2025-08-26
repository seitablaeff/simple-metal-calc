import { db, type NewGroup, type NewSubgroup, type Calculation } from '../db/db';

// вычисления

export async function setDbCalculationTitle(calculationId: number, newTitle: string) {
  await db.calculations.update(calculationId, { title: newTitle });
}

export async function setDbCalculationExpression(calculationId: number, newExpression: string) {
  await db.calculations.update(calculationId, { expression: newExpression });
}

export async function setDbCalculationResult(calculationId: number, newResult: number) {
  // Сначала обновляем result
  await db.calculations.update(calculationId, { result: newResult });

  // Получаем subgroupId этого вычисления
  const calculation = await db.calculations.get(calculationId);
  if (calculation) {
    // Пересчитываем total для подгруппы
    await updateSubgroupTotal(calculation.subgroupId);
  }
}

export async function getAllCalculations() {
  return await db.calculations.toArray();
}

export async function deleteAllCalculations() {
  return await db.calculations.clear();
}

export async function addCalculationToDB(newCalculation: Omit<Calculation, 'id'>) {
  const id = await db.calculations.add(newCalculation);

  // Пересчитываем total для подгруппы
  await updateSubgroupTotal(newCalculation.subgroupId);

  return id;
}

export async function deleteCalculationFromDB(calculationId: number) {
  const calculation = await db.calculations.get(calculationId);
  if (!calculation) return;

  await db.calculations.delete(calculationId);

  // Пересчитываем total после удаления
  await updateSubgroupTotal(calculation.subgroupId);
}

// подгруппы

export async function getAllSubgroups() {
  return await db.subgroups.toArray();
}

export async function deleteAllSubgroups() {
  return await db.subgroups.clear();
}

export async function addSubgroupToDb(newSubgroup: NewSubgroup) {
  return await db.subgroups.add({ ...newSubgroup, total: 0 }); // новый total = 0
}

export async function setDbSubgroupTitle(subgroupId: number, newTitle: string) {
  await db.subgroups.update(subgroupId, { title: newTitle });
}

export async function deleteSubgroupFromDb(subgroupId: number) {
  await db.transaction('rw', db.subgroups, db.calculations, async () => {
    // Удаляем все вычисления подгруппы
    await db.calculations.where('subgroupId').equals(subgroupId).delete();
    // Удаляем саму подгруппу
    await db.subgroups.delete(subgroupId);
  });
}

// 🔥 Главная функция: пересчитывает и обновляет total
export async function updateSubgroupTotal(subgroupId: number) {
  const calculations = await db.calculations
    .where('subgroupId')
    .equals(subgroupId)
    .toArray();

  const total = calculations.reduce((sum, calc) => sum + calc.result, 0);

  await db.subgroups.update(subgroupId, { total });
}

// группы

export async function getAllGroups() {
  return await db.groups.toArray();
}

export async function deleteAllGroups() {
  return await db.groups.clear();
}

export async function addGroupToDb(newGroup: NewGroup) {
  return await db.groups.add(newGroup);
}

export async function deleteGroupFromDb(groupId: number) {
  await db.transaction('rw', db.groups, db.subgroups, db.calculations, async () => {
    const subgroups = await db.subgroups.where('groupId').equals(groupId).toArray();
    const subgroupIds = subgroups.map(sub => sub.id);

    if (subgroupIds.length > 0) {
      await db.calculations.where('subgroupId').anyOf(...subgroupIds).delete();
    }

    await db.subgroups.where('groupId').equals(groupId).delete();
    await db.groups.delete(groupId);
  });
}