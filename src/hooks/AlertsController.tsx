
import React, { useState, useEffect } from 'react';
import { Alert } from '../types/Alert';
import { AlertsView } from '../../src/pages/alerts/AlertsView';
import { api } from '../api/api';
import { SkeletonLoader } from '../components/common/SkeletonLoader';

export const AlertsController: React.FC = () => {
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

  if (loading) return <SkeletonLoader />;

  return (
    <AlertsView 
      alerts={alerts} 
      onMarkAsRead={handleMarkAsRead} 
    />
  );
};
