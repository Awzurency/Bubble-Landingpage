
import { useState, useEffect } from 'react';

/**
 * Hook: useWatchlist
 * Manages the collection of stock symbols the user wants to monitor.
 * User control is a key UX pillar: allowing customization builds trust and long-term utility.
 */
export const useWatchlist = () => {
  const [watchlist, setWatchlist] = useState<string[]>(['AAPL', 'MSFT', 'SPY']);

  const addToWatchlist = (symbol: string) => {
    if (!watchlist.includes(symbol)) {
      setWatchlist(prev => [...prev, symbol]);
    }
  };

  const removeFromWatchlist = (symbol: string) => {
    setWatchlist(prev => prev.filter(s => s !== symbol));
  };

  const toggleWatchlist = (symbol: string) => {
    if (watchlist.includes(symbol)) {
      removeFromWatchlist(symbol);
    } else {
      addToWatchlist(symbol);
    }
  };

  return { watchlist, addToWatchlist, removeFromWatchlist, toggleWatchlist };
};
