
import React from 'react';
import { RiskLevel } from '../../types/RiskAssessment';

interface BadgeProps {
  level: RiskLevel;
}

export const Badge: React.FC<BadgeProps> = ({ level }) => {
  const styles = {
    [RiskLevel.LOW]: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    [RiskLevel.MEDIUM]: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    [RiskLevel.HIGH]: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
  };

  return (
    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border uppercase tracking-wide ${styles[level]}`}>
      {level} RISK
    </span>
  );
};
