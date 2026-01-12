
import { NewsArticle } from '../types/News';

const MOCK_NEWS_REPORTS: Record<string, Partial<NewsArticle>[]> = {
  'DEFAULT': [
    {
      headline: "Sentinel Intelligence: Global Liquidity Index Reaches Critical 3-Year High",
      snippet: "Advanced correlation models suggest that multi-sector credit spreads are tightening beyond standard defensive tolerances.",
      content: "The Global Liquidity Index (GLI) has crossed the 85.0 threshold, a level not seen since the pre-correction period of 2021. Our Sentinel Intelligence node indicates that this surge is driven by aggressive over-night lending patterns and a marked decrease in cross-asset volatility. Operators are advised to monitor 'safe-haven' rotations as speculative density reaches this localized peak.",
      source: "Sentinel Intelligence",
      sentiment: "NEUTRAL"
    },
    {
      headline: "AI Cluster Analysis Detects Pattern of Retail Exhaustion in Mid-Cap Tech",
      snippet: "Divergence between retail social volume and institutional order book depth points toward a possible session reversal.",
      content: "A detailed sweep of the retail sentiment perimeter shows a 14% drop in coordination clusters over the last 48 hours. Historically, such exhaustion patterns precede a significant re-testing of 50-day SMA supports. Institutional buy-side depth is currently positioned at the 112.5 level, suggesting a wait-and-see approach from large-scale liquidity providers.",
      source: "Bubble Stock Labs",
      sentiment: "NEGATIVE"
    }
  ],
  'AAPL': [
    {
      headline: "Apple Ecosystem Audit: Services Revenue Projected to Exceed 20% of Portfolio",
      snippet: "New subscription telemetry indicates a 94% retention rate among global high-tier user clusters.",
      content: "Apple's transition from hardware-reliant growth to a recurring services model is accelerating. Telemetry from our European and Asian nodes shows a robust adoption of integrated financial services. This shift significantly reduces the asset's traditional seasonal volatility coefficient, aligning it more closely with long-term defensive stable-coin benchmarks.",
      source: "Financial Protocol",
      sentiment: "POSITIVE"
    },
    {
      headline: "EU Regulatory Perimeter Tightens Around App Store Monitization",
      snippet: "Proposed legislative amendments could impact net services margin by 250 basis points.",
      content: "Recent legal filings in the EU suggest a broad challenge to the current 30% commission structure. Our analytical projection models show that while the immediate impact is priced in, a prolonged legal battle could lead to a 'pervasive friction' sentiment, potentially dragging the momentum index below the current 82.0 level.",
      source: "Market Watch",
      sentiment: "NEGATIVE"
    }
  ],
  'BTC': [
    {
      headline: "On-Chain Audit: Exchange Net Outflows Reach Historic Monthly Highs",
      snippet: "Approximately 45,000 BTC moved into cold storage custody solutions in the last 72 hours.",
      content: "The supply-side crunch is becoming evident as exchange balances drop to 2017 levels. On-chain telemetry confirms that 'whale' clusters are prioritizing long-term cold custody, which historically precedes a significant supply shock. Our volatility engine suggests a potential 12% expansion in the upside vector within the current 12-cycle window.",
      source: "Crypto Perimeter",
      sentiment: "POSITIVE"
    }
  ],
  'NVDA': [
    {
      headline: "NVIDIA Blackwell Architecture Report: Pre-Order Backlog Extends to 2026",
      snippet: "Enterprise AI clusters commit record capital to next-gen compute nodes as demand remains inelastic.",
      content: "The demand for high-performance compute shows no signs of saturation. Hyperscalers are currently engaged in a 'compute arms race,' with lead times for Blackwell H200 nodes extending beyond previous algorithmic projections. This inelastic demand curve provides a significant floor for the current valuation disconnect, despite its high nominal price point.",
      source: "HPC Digest",
      sentiment: "POSITIVE"
    }
  ]
};

export const fetchNewsForSymbol = (symbol: string): NewsArticle[] => {
  const reports = MOCK_NEWS_REPORTS[symbol] || MOCK_NEWS_REPORTS['DEFAULT'];
  const now = new Date();
  
  return reports.map((report, index) => ({
    id: `${symbol}-news-${index}`,
    symbol: symbol,
    headline: report.headline || "Telemetry Sync Update",
    snippet: report.snippet || "Synthesizing market signal data for this asset...",
    content: report.content || "Full intelligence report content is currently being processed by the Sentinel node. Preliminary analysis indicates that the observed price volatility is a direct result of localized sentiment shifts and order-book thinning. Final audit results will be transmitted once the cross-asset correlation is verified.",
    source: report.source || "Global Audit",
    timestamp: new Date(now.getTime() - (index * 45 * 60000)).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    sentiment: report.sentiment as any || "NEUTRAL",
    url: "#"
  }));
};
