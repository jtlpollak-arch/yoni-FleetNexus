export interface Entity {
  id: string;
  name: string;
  type: 'robot' | 'sensor' | 'gateway';
  layer: string;
  pos_x: number;
  pos_y: number;
  pos_z: number;      // מצביע ל-floor_id בתוך היררכיית המבנה
  current_state: {
    battery?: number;
    status?: 'idle' | 'active' | 'error';
    last_seen?: string;
  };
}