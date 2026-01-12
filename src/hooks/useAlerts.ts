
import { useState, useEffect } from 'react';
import { Alert } from '../../src/types/Alert';
import { api } from '../api/api';

/**
 * Hook: useAlerts
 * Architecture: Extracts logic from the former AlertsController.
 * This supports the "Hooks-as-Controllers" pattern, making UI purely presentational.
 */
export const useAlerts = () => {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const data = await api.getAlerts();
        setAlerts(data);
        setLoading(false);
      } catch (err) {
        setLoading(false);
      }
    };
    fetchAlerts();
  }, []);

  const handleMarkAsRead = async (id: string) => {
    try {
      await api.acknowledgeAlert(id);
      setAlerts(prev => prev.map(a => a.id === id ? { ...a, read: true } : a));
    } catch (err) {
      console.error('Failed to acknowledge alert:', err);
    }
  };

  return { alerts, loading, handleMarkAsRead };
};
