export interface Entity {
  id: string;
  name: string;
  type: 'robot' | 'sensor' | 'gateway';
  // נשתמש ב-floor_id כקישור להיררכיה
  floor_id: string; 
  pos_x: number;
  pos_y: number;
  current_state: {
    battery?: number;
    status?: 'idle' | 'active' | 'error';
    last_seen?: string;
    [key: string]: any; // מאפשר גמישות לנתוני חיישנים נוספים
  };
  created_at?: string;
}