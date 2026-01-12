
import React, { useState, useEffect } from 'react';
import { fetchRadarData } from '../services/marketService.ts';
import { SearchView } from '../pages/search/SearchView';
import { RadarAsset } from '../types/RiskAssessment';
import { SkeletonLoader } from '../components/common/SkeletonLoader';

interface Props {
  onSelectSymbol: (symbol: string) => void;
}

export const SearchController: React.FC<Props> = ({ onSelectSymbol }) => {
  const [allAssets, setAllAssets] = useState<RadarAsset[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API fetch for global universe
    const timer = setTimeout(() => {
      setAllAssets(fetchRadarData());
      setLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <SkeletonLoader />;

  return <SearchView assets={allAssets} onSelect={onSelectSymbol} />;
};
