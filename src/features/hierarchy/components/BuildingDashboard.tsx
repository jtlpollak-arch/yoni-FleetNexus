import { useNavigation } from '../../../context/NavigationContext';
import { EntitySearch } from '../../fleet/components/EntitySearch';
import { FloorSelector } from '../../fleet/components/FloorSelector';

export const BuildingDashboard = () => {
  const { selectedBuildingId, selectedBuildingName } = useNavigation();

  if (!selectedBuildingId) return null;

  return (
    <div style={{ padding: '20px', background: '#1e1e1e', borderRadius: '8px', color: '#fff' }}>
      <h2>מבנה: {selectedBuildingName}</h2>
      
      {/* כאן הוספנו את החיפוש החכם שלנו */}
      <EntitySearch buildingId={selectedBuildingId} />
      
      <hr style={{ margin: '20px 0', borderColor: '#444' }} />
      
      <h3>בחר קומה:</h3>
      <FloorSelector buildingId={selectedBuildingId!} />
    </div>
  );
};