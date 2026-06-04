import { createContext, useContext, useState, type ReactNode } from 'react';

export interface NavigationContextType {
  // נתוני ארגון
  selectedOrgId: string | null;
  selectedOrgName: string | null;
  setSelectedOrgId: (id: string | null, name?: string | null) => void;

  // נתוני מבנה
  selectedBuildingId: string | null;
  selectedBuildingName: string | null;
  setSelectedBuildingId: (id: string | null, name?: string | null) => void;

  // נתוני קומה
  selectedFloorId: string | null;
  selectedFloorName: string | null;
  setSelectedFloorId: (id: string | null, name?: string | null) => void;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export const NavigationProvider = ({ children }: { children: ReactNode }) => {
  const [selectedOrgId, setSelectedOrgIdState] = useState<string | null>(null);
  const [selectedOrgName, setSelectedOrgName] = useState<string | null>(null);

  const [selectedBuildingId, setSelectedBuildingIdState] = useState<string | null>(null);
  const [selectedBuildingName, setSelectedBuildingName] = useState<string | null>(null);

  const [selectedFloorId, setSelectedFloorIdState] = useState<string | null>(null);
  const [selectedFloorName, setSelectedFloorName] = useState<string | null>(null);

  // פונקציות עוטפות לעדכון ה-State הכפול (גם ID וגם Name)
  const setSelectedOrgId = (id: string | null, name?: string | null) => {
    console.log("מעדכן ארגון:", id, name); // תבדוק בקונסול אם זה מדפיס את השם!
    setSelectedOrgIdState(id);
    setSelectedOrgName(name || null);
    // איפוס של רמות נמוכות יותר בעת בחירת ארגון חדש
    if (!id) {
      setSelectedBuildingIdState(null);
      setSelectedBuildingName(null);
      setSelectedFloorIdState(null);
      setSelectedFloorName(null);
    }
  };

  const setSelectedBuildingId = (id: string | null, name?: string | null) => {
    setSelectedBuildingIdState(id);
    setSelectedBuildingName(name || null);
    // איפוס קומה בעת בחירת מבנה חדש
    if (!id) {
      setSelectedFloorIdState(null);
      setSelectedFloorName(null);
    }
  };

  const setSelectedFloorId = (id: string | null, name?: string | null) => {
    setSelectedFloorIdState(id);
    setSelectedFloorName(name || null);
  };

  return (
    <NavigationContext.Provider value={{ 
      selectedOrgId, selectedOrgName, setSelectedOrgId,
      selectedBuildingId, selectedBuildingName, setSelectedBuildingId,
      selectedFloorId, selectedFloorName, setSelectedFloorId 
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