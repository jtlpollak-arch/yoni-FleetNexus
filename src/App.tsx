import { useNavigation } from './context/NavigationContext';
import { OrgSelector } from './features/hierarchy/components/OrgSelector';
import { BuildingSelector } from './features/hierarchy/components/BuildingSelector';
import { MapContainer } from './features/fleet/components/MapContainer';
import { FloorSelector } from './features/fleet/components/FloorSelector';
import { Breadcrumbs } from './features/hierarchy/components/Breadcrumbs';

function App() {
  const { selectedOrgId, selectedBuildingId, selectedFloorId } = useNavigation();

  return (
    <div dir="rtl" style={{ backgroundColor: '#1a1a1a', color: '#fff', minHeight: '100vh', padding: '20px' }}>
      <h1 style={{ textAlign: 'center' }}>FleetNexus</h1>


      <Breadcrumbs />

      {!selectedOrgId ? (
        <OrgSelector /> 
      ) : !selectedBuildingId ? (
        <BuildingSelector orgId={selectedOrgId} />
      ) : !selectedFloorId ? (
        <FloorSelector buildingId={selectedBuildingId} />
      ) : (
        <MapContainer />
      )}
    </div>
  );
}

export default App;