// src/features/fleet/components/EntitySearch.tsx
import { useState, useEffect } from 'react';
import { useNavigation } from '../../../context/NavigationContext';
import { fetchAllEntitiesByBuilding } from '../api';

// src/features/fleet/components/EntitySearch.tsx
export const EntitySearch = ({ buildingId }: { buildingId: string }) => {
  const { setSelectedFloorId } = useNavigation();
  const [entities, setEntities] = useState<any[]>([]);

  useEffect(() => {
    // הוספת log לבדיקה
    fetchAllEntitiesByBuilding(buildingId).then((data) => {
      console.log("רובוטים שנמצאו במבנה:", data);
      setEntities(data || []);
    });
  }, [buildingId]);

  return (
    <div style={{ margin: '10px 0' }}>
      <input 
        list="entity-list" 
        placeholder="חפש רובוט במבנה..." 
        onChange={(e) => {
          const selected = entities.find(en => en.name === e.target.value);
          if (selected) {
            setSelectedFloorId(selected.floor_id, selected.name);
          }
        }}
      />
      <datalist id="entity-list">
        {entities.map(en => (
          <option key={en.id} value={en.name} />
        ))}
      </datalist>
    </div>
  );
};