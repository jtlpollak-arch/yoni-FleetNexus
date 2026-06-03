import { useState } from 'react';
import { supabase } from '../../../supabaseClient';

interface AddEntityFormProps {
  onEntityAdded: () => void;
  availableFloors: number[]; // נקבל את רשימת הקומות הקיימות מה-App
}

export const AddEntityForm = ({ onEntityAdded, availableFloors }: AddEntityFormProps) => {
  const [name, setName] = useState('');
  const [selectedFloor, setSelectedFloor] = useState(availableFloors[0] || 1);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // הוספת רובוט לפי הקומה שנבחרה בטופס
    const { error } = await supabase.from('entities').insert([
      { name, type: 'robot', layer: 'general', pos_x: 50, pos_y: 50, pos_z: selectedFloor, current_state: { battery: 100 } }
    ]);

    if (!error) {
      setName('');
      onEntityAdded();
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} style={{ background: '#333', padding: '15px', borderRadius: '8px', marginBottom: '20px', display: 'flex', gap: '10px', alignItems: 'center' }}>
      <input 
        value={name} 
        onChange={(e) => setName(e.target.value)} 
        placeholder="שם הרובוט" 
        style={{ padding: '8px', borderRadius: '4px', border: 'none' }}
      />
      
      <select value={selectedFloor} onChange={(e) => setSelectedFloor(Number(e.target.value))} style={{ padding: '8px', borderRadius: '4px' }}>
        {availableFloors.map(f => <option key={f} value={f}>קומה {f}</option>)}
      </select>

      <button type="submit" disabled={loading} style={{ padding: '8px 15px', cursor: 'pointer', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}>
        {loading ? 'מוסיף...' : 'הוסף לצי'}
      </button>
    </form>
  );
};