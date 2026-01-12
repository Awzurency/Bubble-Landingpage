
import React from 'react';
import { useDashboard } from '../hooks/useDashboard';
import { DashboardView } from '../pages/dashboard/DashboardView';
import { SkeletonLoader } from '../components/common/SkeletonLoader';
import { ErrorState } from '../components/common/ErrorState';
import { CurrencyConfig } from '../App';

interface Props {
  defaultSymbol?: string;
  onNotification?: (msg: string, type?: 'info' | 'success') => void;
  currency: CurrencyConfig;
}

/**
 * Page: DashboardPage
 * Architecture: Replaces DashboardController as the high-level view entry point.
 */
export const DashboardPage: React.FC<Props> = ({ defaultSymbol = 'AAPL', onNotification, currency }) => {
  const { 
    stock, risk, loading, error, watchlist, activeSymbol, 
    setActiveSymbol, toggleWatchlist, handleAddInstrument 
  } = useDashboard(defaultSymbol, onNotification);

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
