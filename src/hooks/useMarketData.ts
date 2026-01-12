
import { useState, useEffect } from 'react';
import { Stock } from '../../src/types/Stock';
import { RiskAssessment } from '../../src/types/RiskAssessment';
import { api } from '../api/api';

/**
 * Hook: useMarketData
 * Synchronizes component state with the backend telemetry.
 * Educational Comment: This hook uses the 'api.ts' service to pull dynamic data.
 * It handles the loading state and potential network errors gracefully.
 */
export const useMarketData = (symbol: string) => {
  const [stock, setStock] = useState<Stock | null>(null);
  const [risk, setRisk] = useState<RiskAssessment | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    const fetchData = async () => {
      try {
        // Parallel fetching for performance optimization
        const [stockData, riskData] = await Promise.all([
          api.getStock(symbol),
          api.getRiskAssessment(symbol)
        ]);

        if (isMounted) {
          setStock(stockData);
          setRisk(riskData);
          setLoading(false);
        }
      } catch (err: any) {
        if (isMounted) {
          setError(err.message || "Failed to synchronize with Sentinel nodes.");
          setLoading(false);
        }
      }
    };

    fetchData();
    return () => { isMounted = false; };
  }, [symbol]);

  return { stock, risk, loading, error };
};
