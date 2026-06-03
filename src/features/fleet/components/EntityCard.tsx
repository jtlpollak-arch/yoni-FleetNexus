import type { Entity } from "../types";

interface EntityCardProps {
  entity: Entity;
  isSelected: boolean;
}

export const EntityCard = ({ entity, isSelected }: EntityCardProps) => {
  return (
    <div style={{ 
      border: isSelected ? '2px solid #66b2ff' : '1px solid #444', 
      padding: '15px', 
      borderRadius: '8px', 
      backgroundColor: isSelected ? '#3a3a3a' : '#2d2d2d', 
      transition: 'all 0.3s ease' 
    }}>
      <h3 style={{ margin: '0 0 10px 0', color: isSelected ? '#fff' : '#66b2ff' }}>{entity.name}</h3>
      <p style={{ margin: '5px 0' }}><strong>סוג:</strong> {entity.type}</p>
      <p style={{ margin: '5px 0' }}><strong>שכבה:</strong> {entity.floor_id}</p>
      <p style={{ margin: '5px 0' }}><strong>מיקום:</strong> X:{entity.pos_x} | Y:{entity.pos_y}</p>
      
      <div style={{ marginTop: '10px' }}>
        <strong>סטטוס עדכני:</strong>
        <pre dir="ltr" style={{ 
          background: '#1e1e1e', 
          color: '#00ff00', 
          padding: '10px', 
          borderRadius: '4px', 
          fontSize: '13px', 
          overflowX: 'auto', 
          border: '1px solid #00ff0033' 
        }}>
          {JSON.stringify(entity.current_state, null, 2)}
        </pre>
      </div>
    </div>
  );
};