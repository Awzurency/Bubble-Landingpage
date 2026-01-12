
import { Stock, StockPricePoint } from '../types/Stock';
import { RiskAssessment, RiskLevel, RadarAsset } from '../types/RiskAssessment';

const generateHistory = (count: number, startPrice: number): StockPricePoint[] => {
  const history: StockPricePoint[] = [];
  let current = startPrice;
  const now = new Date();
  
  for (let i = 0; i < count; i++) {
    const time = new Date(now.getTime() - (count - i) * 60000);
    const change = (Math.random() - 0.45) * 2.5;
    current += change;
    history.push({
      time: time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      price: parseFloat(current.toFixed(2)),
      volume: Math.floor(Math.random() * 2000)
    });
  }
  return history;
};

const STOCKS_DB: Record<string, { name: string, price: number }> = {
  'AAPL': { name: 'Apple Inc.', price: 185.92 },
  'MSFT': { name: 'Microsoft Corp.', price: 415.50 },
  'GOOGL': { name: 'Alphabet Inc.', price: 142.65 },
  'TSLA': { name: 'Tesla, Inc.', price: 175.22 },
  'SPY': { name: 'S&P 500 ETF', price: 512.30 },
  'NVDA': { name: 'NVIDIA Corp.', price: 875.30 },
  'BTC': { name: 'Bitcoin', price: 64230.10 },
  'ETH': { name: 'Ethereum', price: 3420.50 },
  'COIN': { name: 'Coinbase Global', price: 240.15 },
  'AMD': { name: 'Advanced Micro Devices', price: 170.40 },
  'AMZN': { name: 'Amazon.com Inc.', price: 178.22 },
  'META': { name: 'Meta Platforms Inc.', price: 505.30 },
  'NFLX': { name: 'Netflix Inc.', price: 620.10 },
  'BRK.B': { name: 'Berkshire Hathaway', price: 405.20 },
  'JPM': { name: 'JPMorgan Chase & Co.', price: 195.40 },
  'V': { name: 'Visa Inc.', price: 282.15 },
  'UNH': { name: 'UnitedHealth Group', price: 490.50 },
  'MA': { name: 'Mastercard Inc.', price: 465.80 },
  'HD': { name: 'Home Depot Inc.', price: 355.90 },
  'PFE': { name: 'Pfizer Inc.', price: 28.50 },
  'DIS': { name: 'Walt Disney Co.', price: 112.40 },
  'NKE': { name: 'Nike Inc.', price: 95.20 },
  'SOL': { name: 'Solana', price: 145.20 },
  'ADA': { name: 'Cardano', price: 0.45 },
  'DOT': { name: 'Polkadot', price: 7.20 },
  'AVAX': { name: 'Avalanche', price: 35.80 },
  'MATIC': { name: 'Polygon', price: 0.70 },
  'LINK': { name: 'Chainlink', price: 18.20 },
  'UNI': { name: 'Uniswap', price: 8.50 },
  'LTC': { name: 'Litecoin', price: 82.40 }
};

const getSymbolSeed = (s: string) => s.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);

export const fetchInitialStock = (symbol: string): Stock => {
  const data = STOCKS_DB[symbol] || { name: 'Unknown Asset', price: 100.00 };
  return {
    symbol,
    name: data.name,
    currentPrice: data.price,
    changePercent: parseFloat(((Math.random() * 5) - 2).toFixed(2)),
    history: generateHistory(24, data.price)
  };
};

export const fetchInitialRisk = (symbol: string): RiskAssessment => {
  const seed = getSymbolSeed(symbol);
  const isSpeculative = ['TSLA', 'NVDA', 'BTC', 'COIN', 'SOL', 'NFLX', 'AVAX', 'AMD', 'ETH'].includes(symbol);
  
  // Deterministic and varied probability distribution
  const baseRange = 10; 
  const variance = (seed * 13) % 40; 
  const specBoost = isSpeculative ? 35 + (seed % 15) : (seed % 12);
  
  let probability = baseRange + variance + specBoost;
  // Ensure precise granularity with deterministic jitter
  probability = Math.min(99.1, Math.max(5.4, probability + (seed % 100) / 100));
  
  const level = probability > 70 ? RiskLevel.HIGH : (probability > 35 ? RiskLevel.MEDIUM : RiskLevel.LOW);
  
  return {
    overallLevel: level,
    bubbleProbability: parseFloat(probability.toFixed(1)),
    probabilityContext: probability > 70 
      ? `${probability.toFixed(1)}% — Significant decoupling detected` 
      : (probability > 35 ? `${probability.toFixed(1)}% — Transitionary speculative phase` : `${probability.toFixed(1)}% — Stable fundamental tracking`),
    trend: probability > 85 ? 'ESCALATING' : (probability < 20 ? 'IMPROVING' : 'STABLE'),
    confidence: 0.88 + ((seed % 10) / 100),
    reasoning: probability > 70 
      ? `**Detection Warning.** ${symbol} shows extreme **valuation-momentum divergence**. Decoupling from fundamental cash-flow targets is estimated at **${probability.toFixed(1)}%** probability.`
      : `${symbol} exhibits **synchronized liquidity flow**. Current analytical sweep indicates price action is largely **anchored to session-volume clusters** (Risk: ${probability.toFixed(1)}%).`,
    keyFactors: [
      { label: "Price Momentum", score: Math.min(98, Math.floor(probability * 1.02)), description: "Rate of change vs historical volatility.", status: probability > 75 ? 'ANOMALOUS' : 'NORMAL', why: "Momentum exceeds 2-sigma thresholds." },
      { label: "Volume Divergence", score: Math.min(96, Math.floor(probability * 0.98)), description: "Thinning liquidity in price discovery.", status: probability > 80 ? 'ANOMALOUS' : 'NORMAL', why: "Decreasing depth at peak prices." },
      { label: "Social Sentiment", score: Math.min(99, Math.floor(probability + (seed % 8))), description: "Retail euphoria cluster density.", status: probability > 60 ? 'ANOMALOUS' : 'NORMAL', why: "Sentiment mentions trending vertically." },
      { label: "Fundamental Gap", score: Math.max(5, Math.floor(probability * 0.85)), description: "Valuation disconnect vs peers.", status: probability > 85 ? 'ANOMALOUS' : 'NORMAL', why: "P/E ratio reaching historical ceiling." }
    ]
  };
};

export const fetchRadarData = (): RadarAsset[] => {
  return Object.keys(STOCKS_DB).map(symbol => {
    const risk = fetchInitialRisk(symbol);
    const seed = getSymbolSeed(symbol);
    return {
      symbol,
      name: STOCKS_DB[symbol].name,
      valuationDisconnect: risk.bubbleProbability * (0.8 + (seed % 6) / 10),
      momentum: risk.bubbleProbability * (0.95 + (seed % 3) / 10),
      volume: 1500 + (seed % 40) * 150,
      probability: risk.bubbleProbability,
      level: risk.overallLevel
    };
  });
};

export const getAvailableSymbols = () => Object.keys(STOCKS_DB);
