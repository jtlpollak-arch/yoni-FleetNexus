import { useEffect, useState } from 'react';
import { useNavigation } from '../../../context/NavigationContext';
import { fetchOrganizations } from '../api';
import type { Organization } from '../types';

export const OrgSelector = () => {
  const { setSelectedOrgId } = useNavigation();
  const [orgs, setOrgs] = useState<Organization[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrganizations()
      .then((data) => {
        console.log('נתונים שהתקבלו מה-API:', data);
        setOrgs(data);
      })
      .catch((err) => console.error('שגיאה בשליפה:', err))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div>טוען ארגונים...</div>;

  return (
    <div style={{ padding: '20px', background: '#252525', borderRadius: '8px' }}>
      <h3>בחר ארגון לניהול:</h3>
      <div style={{ display: 'flex', gap: '10px' }}>
        {orgs.map((org) => (
          <button 
            key={org.id} 
            onClick={() => setSelectedOrgId(org.id, org.name)}
            style={{ padding: '10px 20px', cursor: 'pointer' }}
          >
            {org.name}
          </button>
        ))}
      </div>
    </div>
  );
};