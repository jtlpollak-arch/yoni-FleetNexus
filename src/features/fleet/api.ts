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