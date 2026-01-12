
import { useState, useEffect } from 'react';
import { useMarketData } from './useMarketData';
import { useWatchlist } from './useWatchlist';

/**
 * Hook: useDashboard
 * Architecture: Centralizes dashboard business logic. 
 * Allows the DashboardPage to focus purely on rendering the view.
 */
export const useDashboard = (defaultSymbol: string, onNotification?: (msg: string, type?: 'info' | 'success') => void) => {
  const [activeSymbol, setActiveSymbol] = useState(defaultSymbol);

  useEffect(() => {
    setActiveSymbol(defaultSymbol);
  }, [defaultSymbol]);

  const { stock, risk, loading, error } = useMarketData(activeSymbol);
  const { watchlist, toggleWatchlist, addToWatchlist } = useWatchlist();

  const handleAddInstrument = (symbol: string) => {
    addToWatchlist(symbol.toUpperCase());
    if (onNotification) onNotification(`Instrument ${symbol.toUpperCase()} added to perimeter.`, 'success');
  };

  return {
    activeSymbol,
    setActiveSymbol,
    stock,
    risk,
    loading,
    error,
    watchlist,
    toggleWatchlist,
    handleAddInstrument
  };
};
