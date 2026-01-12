
import { useState, useEffect } from 'react';
import { api } from '../api/api';
import { RadarAsset } from '../../src/types/RiskAssessment';

/**
 * Hook: useRadar
 * Manages the global market perimeter scan.
 */
export const useRadar = (onNotification?: (msg: string, type?: 'info' | 'success') => void) => {
  const [data, setData] = useState<RadarAsset[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshData = async (isGlobal: boolean = false) => {
    setLoading(true);
    try {
      const radarData = await api.getRadarData();
      setData(radarData);
      setLoading(false);
      if (onNotification) {
        onNotification(isGlobal ? "Global Audit Complete." : "Logic refined. Radar synchronized.", 'success');
      }
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshData();
  }, []);

  return { data, loading, refreshData };
};
