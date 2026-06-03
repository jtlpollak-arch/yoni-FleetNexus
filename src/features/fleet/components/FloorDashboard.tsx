import type { Entity } from '../types';

interface DashboardProps {
  entities: Entity[];
}

export const FloorDashboard = ({ entities }: DashboardProps) => {
  const activeCount = entities.filter(e => e.current_state.status === 'active').length;
  const batterySum = entities.reduce((acc, curr) => acc + (curr.current_state.battery || 0), 0);
  const avgBattery = entities.length > 0 ? Math.round(batterySum / entities.length) : 0;

  return (
    <div style={{ 
      display: 'flex', gap: '20px', padding: '15px', 
      background: '#1a1a1a', color: '#fff', borderRadius: '8px', marginBottom: '10px' 
    }}>
      <div>סה"כ רובוטים: <strong>{entities.length}</strong></div>
      <div>פעילים: <strong style={{ color: '#00ff00' }}>{activeCount}</strong></div>
      <div>סוללה ממוצעת: <strong>{avgBattery}%</strong></div>
    </div>
  );
};