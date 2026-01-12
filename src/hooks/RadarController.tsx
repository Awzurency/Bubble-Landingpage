
import React, { useState, useEffect } from 'react';
import { api } from '../api/api';
import { BubbleRadarView } from '../pages/radar/BubbleRadarView';
import { SkeletonLoader } from '../components/common/SkeletonLoader';
import { RadarAsset } from '../types/RiskAssessment';

interface Props {
  onSelectSymbol: (symbol: string) => void;
  onNotification?: (msg: string, type?: 'info' | 'success') => void;
}

export const RadarController: React.FC<Props> = ({ onSelectSymbol, onNotification }) => {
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

  if (loading) return <SkeletonLoader />;

  return <BubbleRadarView assets={data} onSelect={onSelectSymbol} onRefresh={() => refreshData(true)} />;
};
