import type { Entity } from '../types';

interface MapProps {
  entities: Entity[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

export const Map = ({ entities, selectedId, onSelect }: MapProps) => {
  return (
    <div style={{ 
      position: 'relative', 
      width: '600px', 
      height: '400px', 
      backgroundColor: '#000', 
      border: '2px solid #555', 
      margin: '20px auto' 
    }}>
      {entities.map(entity => {
        const isSelected = entity.id === selectedId;
        return (
          <div 
            key={entity.id}
            onClick={() => onSelect(entity.id)}
            style={{
              position: 'absolute',
              left: `${entity.pos_x}%`,
              top: `${entity.pos_y}%`,
              width: isSelected ? '20px' : '12px',
              height: isSelected ? '20px' : '12px',
              backgroundColor: entity.type === 'robot' ? '#00ff00' : '#ff9900',
              borderRadius: '50%',
              transform: 'translate(-50%, -50%)',
              cursor: 'pointer',
              border: isSelected ? '3px solid white' : 'none',
              transition: 'all 0.2s ease'
            }}
          />
        );
      })}
    </div>
  );
};