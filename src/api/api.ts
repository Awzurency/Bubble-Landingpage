
/**
 * API Service (Frontend Bridge)
 * Targeted at FastAPI backend (http://localhost:8000).
 */
const BASE_URL = 'http://localhost:8000'; 

export const api = {
  async getRadarData() {
    try {
      const response = await fetch(`${BASE_URL}/api/radar`);
      if (!response.ok) throw new Error('Backend perimeter offline.');
      return await response.json();
    } catch (error) {
      console.error('API Error (getRadarData):', error);
      throw error;
    }
  },

  async getStock(symbol: string) {
    const response = await fetch(`${BASE_URL}/api/stocks/${symbol}`);
    if (!response.ok) throw new Error(`Asset ${symbol} failed verification.`);
    return await response.json();
  },

  async getRiskAssessment(symbol: string) {
    const response = await fetch(`${BASE_URL}/api/risk/${symbol}`);
    if (!response.ok) throw new Error(`Risk audit failed for ${symbol}.`);
    return await response.json();
  },

  async getAlerts() {
    const response = await fetch(`${BASE_URL}/api/alerts`);
    return await response.json();
  },

  async acknowledgeAlert(id: string | number) {
    const response = await fetch(`${BASE_URL}/api/alerts/${id}/read`, { method: 'PUT' });
    return await response.json();
  },

  async getNews(symbol: string) {
    const response = await fetch(`${BASE_URL}/api/news/${symbol}`);
    return await response.json();
  }
};
