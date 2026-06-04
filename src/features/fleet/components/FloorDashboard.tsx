import type { Entity } from '../types';
import { calculateFleetStats } from '../utils';

export const FloorDashboard = ({ entities }: { entities: Entity[] }) => {
  const { total, active, avgBattery } = calculateFleetStats(entities);

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'space-around', 
      padding: '20px', 
      background: 'linear-gradient(135deg, #2c3e50 0%, #000000 100%)', // שיפוע כהה
      color: '#fff', 
      borderRadius: '12px', 
      marginBottom: '20px', 
      border: '1px solid #34495e',
      boxShadow: '0 4px 6px rgba(0,0,0,0.3)' // צל להפרדה מהרקע
    }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '0.8rem', color: '#bdc3c7' }}>סה"כ ישויות</div>
        <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{total}</div>
      </div>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '0.8rem', color: '#bdc3c7' }}>פעילים</div>
        <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#2ecc71' }}>{active}</div>
      </div>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '0.8rem', color: '#bdc3c7' }}>ממוצע סוללה</div>
        <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{avgBattery}%</div>
      </div>
    </div>
  );
};