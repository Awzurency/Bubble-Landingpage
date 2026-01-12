
import React, { useState, useEffect } from 'react';
import { useMarketData } from '../hooks/useMarketData';
import { useWatchlist } from '../hooks/useWatchlist';
import { DashboardView } from '../pages/dashboard/DashboardView';
import { SkeletonLoader } from '../components/common/SkeletonLoader';
import { ErrorState } from '../components/common/ErrorState';
import { CurrencyConfig } from '../App';

interface Props {
  defaultSymbol?: string;
  onNotification?: (msg: string, type?: 'info' | 'success') => void;
  currency: CurrencyConfig;
}

export const DashboardController: React.FC<Props> = ({ defaultSymbol = 'AAPL', onNotification, currency }) => {
  const [activeSymbol, setActiveSymbol] = useState(defaultSymbol);

  // Sync with prop if it changes from external navigation (e.g. Radar)
  useEffect(() => {
    setActiveSymbol(defaultSymbol);
  }, [defaultSymbol]);

  const { stock, risk, loading, error } = useMarketData(activeSymbol);
  const { watchlist, toggleWatchlist, addToWatchlist } = useWatchlist();

  const handleAddInstrument = (symbol: string) => {
    addToWatchlist(symbol.toUpperCase());
    if (onNotification) onNotification(`Instrument ${symbol.toUpperCase()} added to perimeter.`, 'success');
  };

  if (loading && !stock) return <SkeletonLoader />;
  if (error) return <ErrorState message={error} />;
  if (!stock || !risk) return null;

  return (
    <DashboardView 
      stock={stock} 
      risk={risk} 
      watchlist={watchlist}
      activeSymbol={activeSymbol}
      onSelectStock={setActiveSymbol}
      onToggleWatchlist={toggleWatchlist}
      onAddWatchlist={handleAddInstrument}
      onNotification={onNotification}
      currency={currency}
    />
  );
};
