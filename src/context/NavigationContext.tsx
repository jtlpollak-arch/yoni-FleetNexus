import { createContext, useContext, useState, type ReactNode } from 'react';

interface NavContextType {
  selectedOrgId: string | null;
  setSelectedOrgId: (id: string | null) => void;
  selectedBuildingId: string | null;
  setSelectedBuildingId: (id: string | null) => void;
  selectedFloorId: string | null;
  setSelectedFloorId: (id: string | null) => void;
}

const NavigationContext = createContext<NavContextType | undefined>(undefined);

export const NavigationProvider = ({ children }: { children: ReactNode }) => {
  const [selectedOrgId, setSelectedOrgId] = useState<string | null>(null);
  const [selectedBuildingId, setSelectedBuildingId] = useState<string | null>(null);
  const [selectedFloorId, setSelectedFloorId] = useState<string | null>(null);

  return (
    <NavigationContext.Provider value={{ 
      selectedOrgId, setSelectedOrgId, 
      selectedBuildingId, setSelectedBuildingId, 
      selectedFloorId, setSelectedFloorId 
    }}>
      {children}
    </NavigationContext.Provider>
  );
};

export const useNavigation = () => {
  const context = useContext(NavigationContext);
  if (!context) throw new Error('useNavigation must be used within a NavigationProvider');
  return context;
};