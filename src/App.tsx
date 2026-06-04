import { useNavigation } from './context/NavigationContext';
import { OrgSelector } from './features/hierarchy/components/OrgSelector';
import { BuildingSelector } from './features/hierarchy/components/BuildingSelector';
import { MapContainer } from './features/fleet/components/MapContainer';
import { FloorSelector } from './features/fleet/components/FloorSelector';
import { Breadcrumbs } from './features/hierarchy/components/Breadcrumbs';
import { GlobalSearch } from './components/GlobalSearch';
import { BuildingDashboard } from './features/hierarchy/components/BuildingDashboard';

function App() {
  const { selectedOrgId, selectedBuildingId, selectedFloorId } = useNavigation();

  return (
    <div dir="rtl" style={{ backgroundColor: '#1a1a1a', color: '#fff', minHeight: '100vh', padding: '20px' }}>
      <h1 style={{ textAlign: 'center' }}>FleetNexus</h1>


      {/* כאן הם יושבים יחד בצורה מסודרת */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '800px', margin: '0 auto' }}>
        <Breadcrumbs />
      </div>

      {!selectedOrgId ? (
          <OrgSelector /> 
        ) : !selectedBuildingId ? (
          <BuildingSelector orgId={selectedOrgId} />
        ) : !selectedFloorId ? (
          // במקום לקפוץ ישר ל-FloorSelector, אנחנו עוברים דרך ה-Dashboard
          <BuildingDashboard /> 
        ) : (
          <MapContainer />
        )}
    </div>
  );
}

export default App;