import { useEffect, useState } from 'react';
import { useNavigation } from '../../../context/NavigationContext';
import { Map } from './Map';
import { fetchEntitiesByFloor } from '../api';
import type { Entity } from '../types';
import { FloorDashboard } from './FloorDashboard';

export const MapContainer = () => {
  const { selectedFloorId } = useNavigation();
  const [entities, setEntities] = useState<Entity[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    // איפוס המצב כשמחליפים קומה
    setSelectedId(null);
    
    if (!selectedFloorId) {
      setLoading(false);
      return;
    }
    
    setLoading(true);
    fetchEntitiesByFloor(selectedFloorId)
      .then(setEntities)
      .finally(() => setLoading(false));
  }, [selectedFloorId]);

  if (loading) return <div>טוען רובוטים לקומה...</div>;
  if (!selectedFloorId) return <div>אנא בחר קומה כדי להציג את המפה.</div>;

  return (
    <div style={{ width: '100%', padding: '10px' }}>
      <FloorDashboard entities={entities} />
      <div style={{ width: '100%', height: '600px', border: '1px solid #ccc' }}>
        <Map 
          entities={entities} 
          selectedId={selectedId} 
          onSelect={setSelectedId} 
        />
      </div>
    </div>
  );
};