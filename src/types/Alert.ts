
import { RiskLevel } from './RiskAssessment';

/**
 * Types: Alert
 * Defines the structure for high-priority risk notifications.
 * Architecture: Moved to types/ to reflect current TypeScript best practices.
 */
export interface Alert {
  id: string;
  timestamp: string;
  symbol: string;
  type: 'VOLATILITY' | 'PATTERN' | 'SENTIMENT';
  severity: RiskLevel;
  title: string;
  description: string;
  read: boolean;
}
