import { supabase } from '../../supabaseClient';
import type{ Entity } from './types';

// שליפת כל הרובוטים לפי קומה ספציפית
export const fetchEntitiesByFloor = async (floorId: string): Promise<Entity[]> => {
  const { data, error } = await supabase
    .from('entities')
    .select('*')
    .eq('floor_id', floorId);

  if (error) {
    console.error('Error fetching entities:', error);
    throw error;
  }

  return data as Entity[];
};

// פונקציה להוספת רובוט חדש (כדי שנוכל להשתמש בה בטופס בהמשך)
export const addEntity = async (entity: Omit<Entity, 'id'>) => {
  const { data, error } = await supabase
    .from('entities')
    .insert([entity])
    .select();

  if (error) throw error;
  return data;
};

// הוסף את זה ל-src/features/fleet/api.ts
export const searchEntitiesByName = async (orgId: string, searchTerm: string) => {
  const { data, error } = await supabase
    .from('entities')
    .select(`
      id, 
      name, 
      floor_id,
      floors!inner(building_id, buildings!inner(org_id))
    `)
    .eq('floors.buildings.org_id', orgId)
    .ilike('name', `%${searchTerm}%`)
    .limit(5);

  if (error) throw error;
  return data;
};

export const getHierarchyByFloor = async (floorId: string) => {
  const { data, error } = await supabase
    .from('floors')
    .select(`
      id, 
      name,
      building_id,
      buildings(id, name, org_id, organizations(id, name))
    `)
    .eq('id', floorId)
    .single();

  if (error) throw error;
  return data;
};

export const fetchAllEntitiesByBuilding = async (buildingId: string) => {
  // נשלוף קודם את כל הקומות של המבנה
  const { data: floors, error: floorError } = await supabase
    .from('floors')
    .select('id')
    .eq('building_id', buildingId);

  if (floorError || !floors) return [];

  const floorIds = floors.map(f => f.id);

  // עכשיו נשלוף את כל הרובוטים ששייכים לאחת הקומות האלו
  const { data: entities, error } = await supabase
    .from('entities')
    .select('id, name, floor_id')
    .in('floor_id', floorIds);

  if (error) {
    console.error("שגיאה בשליפת רובוטים:", error);
    return [];
  }
  return entities;
};