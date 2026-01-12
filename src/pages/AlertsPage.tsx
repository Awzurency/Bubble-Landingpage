
import React from 'react';
import { useAlerts } from '../hooks/useAlerts';
import { AlertsView } from '../../src/pages/alerts/AlertsView';
import { SkeletonLoader } from '../../src/components/common/SkeletonLoader';

/**
 * Page: AlertsPage
 * Architecture: Consumes useAlerts hook to render the Anomaly Logs.
 */
export const AlertsPage: React.FC = () => {
  const { alerts, loading, handleMarkAsRead } = useAlerts();

  if (loading) return <SkeletonLoader />;

  return (
    <AlertsView 
      alerts={alerts} 
      onMarkAsRead={handleMarkAsRead} 
    />
  );
};
