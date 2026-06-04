import { useState } from 'react';
import { useNavigation } from '../context/NavigationContext';
import { searchEntitiesByName, getHierarchyByFloor } from '../features/fleet/api';

export const GlobalSearch = () => {
  const { selectedOrgId, setSelectedOrgId, setSelectedBuildingId, setSelectedFloorId } = useNavigation();
  const [query, setQuery] = useState('');

  const handleSearch = async () => {
    if (!selectedOrgId || !query) return;
    
        const results = await searchEntitiesByName(selectedOrgId, query);
        if (results && results.length > 0) {
            const target = results[0];
            const hierarchy = await getHierarchyByFloor(target.floor_id);

            // התיקון: אם hierarchy הוא מערך, ניגש לאיבר הראשון [0]
            const bData = Array.isArray(hierarchy.buildings) ? hierarchy.buildings[0] : hierarchy.buildings;
            const orgData = Array.isArray(bData.organizations) ? bData.organizations[0] : bData.organizations;

            // עכשיו נשתמש בנתונים המפוענחים:
            setSelectedOrgId(bData.org_id, orgData.name);
            setSelectedBuildingId(hierarchy.building_id, bData.name);
            setSelectedFloorId(target.floor_id, hierarchy.name);
            
            alert(`נמצא! נווט ל-${hierarchy.name}`);
        }
    };

  return (
    <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="חפש רובוט..." />
      <button onClick={handleSearch}>חפש</button>
    </div>
  );
};