
/**
 * Types: RiskAssessment
 * Refined for High-Fidelity Bubble Detection.
 * Architecture: Centralized in types/ for better frontend/backend alignment.
 */
export enum RiskLevel {
  LOW = 'STABLE',
  MEDIUM = 'SPECULATIVE',
  HIGH = 'CRITICAL BUBBLE'
}

export interface RiskFactor {
  label: string;
  score: number; // 0-100
  description: string;
  status: 'NORMAL' | 'ELEVATED' | 'ANOMALOUS';
  why: string; // Brief explanation of the technical indicator
}

export interface RiskAssessment {
  overallLevel: RiskLevel;
  bubbleProbability: number; // 0-100
  probabilityContext: string; // e.g., "Within historical normal range"
  trend: 'IMPROVING' | 'STABLE' | 'ESCALATING';
  confidence: number; // 0.0 - 1.0
  reasoning: string; // Human-readable AI summary
  keyFactors: RiskFactor[];
}

export interface RadarAsset {
  symbol: string;
  name: string;
  valuationDisconnect: number; // X-axis
  momentum: number; // Y-axis
  volume: number; // Bubble size
  probability: number;
  level: RiskLevel;
}
