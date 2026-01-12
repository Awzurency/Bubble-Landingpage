
import React from 'react';
import { useRadar } from '../hooks/useRadar';
import { BubbleRadarView } from '../pages/radar/BubbleRadarView';
import { SkeletonLoader } from '../components/common/SkeletonLoader';

interface Props {
  onSelectSymbol: (symbol: string) => void;
  onNotification?: (msg: string, type?: 'info' | 'success') => void;
}

export const RadarPage: React.FC<Props> = ({ onSelectSymbol, onNotification }) => {
  const { data, loading, refreshData } = useRadar(onNotification);

  if (loading) return <SkeletonLoader />;

  return (
    <BubbleRadarView 
      assets={data} 
      onSelect={onSelectSymbol} 
      onRefresh={() => refreshData(true)} 
    />
  );
};
