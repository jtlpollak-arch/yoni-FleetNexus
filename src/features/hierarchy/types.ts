export interface Organization {
  id: string;
  name: string;
  created_at: string;
}

export interface Building {
  id: string;
  org_id: string;
  name: string;
  address?: string;
}

export interface Floor {
  id: string;
  building_id: string;
  floor_number: number;
  name?: string; // שם תיאורי לקומה אם יש
}