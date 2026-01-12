
/**
 * Types: NewsArticle
 * Represents financial intelligence reports and market news.
 * Architecture: Extracted from models to types.
 */
export interface NewsArticle {
  id: string;
  symbol: string;
  headline: string;
  snippet: string;
  content: string;
  source: string;
  timestamp: string;
  sentiment: 'POSITIVE' | 'NEUTRAL' | 'NEGATIVE';
  url: string;
}
