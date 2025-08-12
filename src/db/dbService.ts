import { db } from './db';

export async function getAllCalculations() {
  return await db.calculations.toArray();
}

export async function deleteAllCalculations() {
    return await db.calculations.clear();
}

export async function getAllSubgroups() {
  return await db.subgroups.toArray();  
}

export async function deleteAllSubgroups() {
  return await db.subgroups.clear()  
}

// export async function getAllGroups() {
//   return await db.groups.toArray();  
// }

// export async function deleteAllGroups() {
//   return await db.groups.clear()  
// }