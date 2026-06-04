import type { Entity } from './types';

export const calculateFleetStats = (entities: Entity[]) => {
  const total = entities.length;
  const active = entities.filter(e => e.current_state?.status === 'active').length;
  const batterySum = entities.reduce((acc, e) => acc + (e.current_state?.battery || 0), 0);
  const avgBattery = total > 0 ? Math.round(batterySum / total) : 0;

  return { total, active, avgBattery };
};