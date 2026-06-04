import { useNavigation } from '../../../context/NavigationContext';

export const Breadcrumbs = () => {
  const { 
    selectedOrgName, selectedBuildingName, selectedFloorName,
    setSelectedOrgId, setSelectedBuildingId, setSelectedFloorId 
  } = useNavigation();

  return (
    <div style={{ padding: '15px', background: '#252525', borderRadius: '8px', marginBottom: '20px', color: '#bdc3c7' }}>
      <span onClick={() => setSelectedOrgId(null)} style={{ cursor: 'pointer', color: '#3498db' }}>בית</span>
      
      {selectedOrgName && (
        <>
          <span style={{ margin: '0 8px' }}>/</span>
          <span onClick={() => setSelectedBuildingId(null)} style={{ cursor: 'pointer', color: '#3498db' }}>{selectedOrgName}</span>
        </>
      )}
      
      {selectedBuildingName && (
        <>
          <span style={{ margin: '0 8px' }}>/</span>
          <span onClick={() => setSelectedFloorId(null)} style={{ cursor: 'pointer', color: '#3498db' }}>{selectedBuildingName}</span>
        </>
      )}
      
      {selectedFloorName && (
        <>
          <span style={{ margin: '0 8px' }}>/</span>
          <span style={{ color: '#fff' }}>{selectedFloorName}</span>
        </>
      )}
    </div>
  );
};