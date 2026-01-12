
/**
 * Service: mockRealtimeService
 * Simulates a WebSocket or polling mechanism.
 */
export const subscribeToPriceUpdates = (callback: (price: number) => void) => {
  const interval = setInterval(() => {
    // Small fluctuations
    const delta = (Math.random() - 0.48) * 0.5; // Slightly biased upward
    callback(delta);
  }, 3000);

  return () => clearInterval(interval);
};
