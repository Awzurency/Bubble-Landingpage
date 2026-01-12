
import React from 'react';
import { Stock } from '../../types/Stock';
import { RiskAssessment, RiskLevel } from '../../types/RiskAssessment';
import { Card } from '../../components/common/Card';
import { AlertCircle, TrendingUp, TrendingDown, Minus, Info, ShieldCheck } from 'lucide-react';
import { CurrencyConfig } from '../../../App.tsx';
interface Props {
  stock: Stock;
  risk: RiskAssessment;
  currency: CurrencyConfig;
}

export const MarketOverview: React.FC<Props> = ({ stock, risk, currency }) => {
  const isCritical = risk.overallLevel === RiskLevel.HIGH;

  const getRiskColor = (level: RiskLevel) => {
    switch (level) {
      case RiskLevel.HIGH: return 'text-[#ff3e3e]';
      case RiskLevel.MEDIUM: return 'text-amber-500';
      default: return 'text-emerald-500';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'ESCALATING': return <TrendingUp size={14} className="text-[#ff3e3e]" />;
      case 'IMPROVING': return <TrendingDown size={14} className="text-emerald-500" />;
      default: return <Minus size={14} className="text-zinc-500" />;
    }
  };

  const renderReasoning = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="text-white font-bold">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <Card className={`lg:col-span-8 group relative overflow-hidden transition-all duration-700 ${isCritical ? 'border-[#ff3e3e]/40 bg-[#ff3e3e]/5 ring-1 ring-[#ff3e3e]/20' : 'bg-zinc-900/40'}`}>
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-8">
             <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${isCritical ? 'bg-[#ff3e3e] animate-ping' : 'bg-emerald-500'}`}></div>
                <span className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.2em]">State: {isCritical ? 'CRITICAL DETECTION' : 'SYSTEM SCAN NORMAL'}</span>
             </div>
             <div className="flex items-center gap-2 px-3 py-1 bg-zinc-900/80 rounded-full border border-zinc-800">
               <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Trend: {risk.trend}</span>
               {getTrendIcon(risk.trend)}
             </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-center gap-6 sm:gap-8 lg:gap-20">
            <div className="relative min-w-[180px] sm:min-w-[200px]">
              <p className="text-zinc-500 text-[11px] font-black uppercase tracking-widest mb-1">Bubble Probability</p>
              <h2 className={`text-6xl sm:text-8xl font-black tracking-tighter font-mono leading-none ${getRiskColor(risk.overallLevel)}`}>
                {risk.bubbleProbability}<span className="text-3xl sm:text-4xl opacity-50">%</span>
              </h2>
              <div className="mt-3 flex items-center gap-2 text-zinc-400 font-bold uppercase tracking-tighter text-[10px] sm:text-xs">
                 <span className={`${getRiskColor(risk.overallLevel)}`}>{risk.overallLevel}</span>
                 <div className="w-1 h-1 rounded-full bg-zinc-700"></div>
                 <span className="opacity-80 truncate">{risk.probabilityContext}</span>
              </div>
            </div>
            
            <div className="flex-1 md:border-l border-zinc-800/50 md:pl-12">
              <h3 className="text-zinc-300 text-lg font-bold mb-3 flex items-center gap-2">
                {isCritical && <AlertCircle size={20} className="text-[#ff3e3e]" />}
                AI Signal Diagnosis
              </h3>
              <p className="text-zinc-400 text-[14px] sm:text-[15px] leading-relaxed font-medium max-w-lg">
                {renderReasoning(risk.reasoning)}
              </p>
            </div>
          </div>
        </div>
      </Card>

      <Card className="lg:col-span-4 flex flex-col justify-between">
        <div className="flex flex-col flex-1">
          <div className="flex justify-between items-start mb-8">
            <div className="space-y-1">
              <span className="text-zinc-500 text-[10px] font-black uppercase tracking-widest">Live exchange ({currency.code})</span>
              <h2 className="text-3xl sm:text-4xl font-black text-white font-mono tracking-tighter">
                {currency.symbol}{(stock.currentPrice * currency.rate).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </h2>
            </div>
            <div className={`px-2 py-1 rounded-lg text-[10px] sm:text-xs font-black ${stock.changePercent >= 0 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-[#ff3e3e]/10 text-[#ff3e3e]'}`}>
               {stock.changePercent >= 0 ? '▲' : '▼'} {Math.abs(stock.changePercent)}%
            </div>
          </div>
          
          <div className="space-y-4 mt-auto">
             <div className="flex justify-between items-center text-[10px] sm:text-[11px]">
                <span className="text-zinc-500 font-bold uppercase tracking-tighter">Speculative Intensity</span>
                <span className={`font-black tracking-widest ${isCritical ? 'text-[#ff3e3e]' : 'text-zinc-300'}`}>{isCritical ? 'OVERHEATED' : 'BALANCED'}</span>
             </div>
             <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                <div className={`h-full ${isCritical ? 'bg-[#ff3e3e]' : 'bg-blue-600'} transition-all duration-1000`} style={{ width: isCritical ? '92%' : '15%' }}></div>
             </div>
          </div>
        </div>

        <div className="mt-8 p-4 bg-zinc-900/50 rounded-xl border border-zinc-800/50 group">
           <div className="flex items-center justify-between mb-2">
             <div className="flex items-center gap-2">
               <ShieldCheck size={14} className="text-blue-500" />
               <span className="text-[10px] font-black text-white uppercase tracking-widest">System Confidence</span>
             </div>
             <Info size={12} className="text-zinc-700 group-hover:text-zinc-400 transition-colors cursor-help" />
           </div>
           <p className="text-[10px] text-zinc-500 leading-relaxed font-medium italic">
             Analysis reflects model agreement: <span className="text-white">{(risk.confidence * 100).toFixed(0)}%</span>.
           </p>
        </div>
      </Card>
    </div>
  );
};
