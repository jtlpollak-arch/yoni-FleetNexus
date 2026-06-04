import { useEffect, useState } from 'react';
import { useNavigation } from '../../../context/NavigationContext';
import { fetchBuildings } from '../api';
import type { Building } from '../types';

interface BuildingSelectorProps {
  orgId: string;
}

export const BuildingSelector = ({ orgId }: BuildingSelectorProps) => {
  const { setSelectedBuildingId } = useNavigation();
  const [buildings, setBuildings] = useState<Building[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBuildings(orgId)
      .then(setBuildings)
      .finally(() => setLoading(false));
  }, [orgId]);

  if (loading) return <div>טוען מבנים...</div>;

  return (
    <div style={{ padding: '20px', background: '#303030', borderRadius: '8px', marginTop: '20px' }}>
      <h3>בחר מבנה:</h3>
      <div style={{ display: 'flex', gap: '10px' }}>
        {buildings.map((building) => (
          <button 
            key={building.id} 
            onClick={() => setSelectedBuildingId(building.id, building.name)}
            style={{ padding: '10px 20px', cursor: 'pointer', background: '#444', color: '#fff', border: 'none', borderRadius: '4px' }}
          >
            {building.name}
          </button>
        ))}
      </div>
    </div>
  );
};