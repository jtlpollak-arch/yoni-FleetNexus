import { useEffect, useState } from 'react';
import { useNavigation } from '../../../context/NavigationContext';
import { fetchFloors } from '../../hierarchy/api';
import type { Floor } from '../../hierarchy/types';

interface FloorSelectorProps {
  buildingId: string; // כאן אנחנו מגדירים שזה קיים!
}

export const FloorSelector = ({ buildingId }: FloorSelectorProps) => {
  const { setSelectedFloorId } = useNavigation();
  const [floors, setFloors] = useState<Floor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFloors(buildingId)
      .then(setFloors)
      .finally(() => setLoading(false));
  }, [buildingId]);

  if (loading) return <div>טוען קומות...</div>;

  return (
    <div style={{ padding: '20px', background: '#333', borderRadius: '8px' }}>
      <h3>בחר קומה:</h3>
      <div style={{ display: 'flex', gap: '10px' }}>
        {floors.map((floor) => (
          <button 
            key={floor.id} 
            onClick={() => setSelectedFloorId(floor.id, floor.name)}
            style={{ padding: '10px 20px', cursor: 'pointer' }}
          >
            קומה {floor.floor_number}
          </button>
        ))}
      </div>
    </div>
  );
};