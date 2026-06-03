import { supabase } from "../../supabaseClient";

export const fetchOrganizations = async () => {
  const { data, error } = await supabase.from('organizations').select('*');
  if (error) throw error;
  return data;
};

export const fetchBuildings = async (orgId: string) => {
  const { data, error } = await supabase.from('buildings').select('*').eq('org_id', orgId);
  if (error) throw error;
  return data;
};

export const fetchFloors = async (buildingId: string) => {
  const { data, error } = await supabase.from('floors').select('*').eq('building_id', buildingId);
  if (error) throw error;
  return data;
};