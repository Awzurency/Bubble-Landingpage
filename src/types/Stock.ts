
/**
 * Types: Stock
 * Represents the fundamental structure of market data.
 * Architecture: Moved to types/ to distinguish pure interfaces from logic-bearing classes.
 */
export interface StockPricePoint {
  time: string;
  price: number;
  volume: number;
}

export interface Stock {
  symbol: string;
  name: string;
  currentPrice: number;
  changePercent: number;
  history: StockPricePoint[];
}
