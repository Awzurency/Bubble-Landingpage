
import React, { useState } from 'react';
import { RiskAssessment, RiskLevel } from '../../types/RiskAssessment';
import { Card } from '../../components/common/Card';
import { Info, ChevronDown, ChevronUp, BrainCircuit, CornerDownRight, HelpCircle } from 'lucide-react';

interface Props {
  risk: RiskAssessment;
  onNotification?: (msg: string, type?: 'info' | 'success') => void;
}

export const RiskIndicator: React.FC<Props> = ({ risk, onNotification }) => {
  const [showTelemetry, setShowTelemetry] = useState(true);
  const [shieldActive, setShieldActive] = useState(false);
  const isCritical = risk.overallLevel === RiskLevel.HIGH;

  const handleAction = () => {
    if (isCritical) {
      setShieldActive(true);
      if (onNotification) onNotification("Defensive Shield Deployed. Liquidity monitors active.", 'success');
    } else {
      if (onNotification) onNotification("Monitoring sequence continued. Perimeter stable.", 'info');
    }
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      {/* DECISION CONTROL CENTER */}
      <Card 
        title="Execution Protocol" 
        subtitle="Context-aware actions for this risk state"
        className={`flex-1 transition-all duration-500 ${shieldActive ? 'ring-2 ring-emerald-500/50 bg-emerald-500/5' : ''}`}
      >
        <div className="space-y-6">
          <div className="space-y-3">
            {(isCritical ? [
              "Halt aggressive expansion; buy-side liquidity is brittle.",
              "Synchronize stop-losses at session-low support levels.",
              "De-leverage positions to reduce exposure to drawdown."
            ] : [
              "Continue standard surveillance protocol.",
              "No bubble indicators currently breached.",
              "Set divergence alert for 15% deviation threshold."
            ]).map((text, i) => (
              <div key={i} className="w-full flex items-start gap-4 p-4 rounded-xl bg-zinc-900/40 border border-zinc-800/30 group hover:border-zinc-700/50 transition-all">
                <div className={`mt-1 flex-shrink-0 w-2 h-2 rounded-full ${isCritical ? (shieldActive ? 'bg-emerald-500' : 'bg-[#ff3e3e]') : 'bg-emerald-500'}`}></div>
                <span className="text-[12px] text-zinc-400 font-medium leading-tight">{text}</span>
              </div>
            ))}
          </div>

          <button 
            onClick={handleAction}
            disabled={shieldActive && isCritical}
            className={`w-full py-4 text-white text-[11px] font-black uppercase tracking-[0.2em] rounded-xl transition-all shadow-lg active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed ${
              isCritical 
                ? (shieldActive ? 'bg-emerald-600' : 'bg-[#ff3e3e] hover:bg-[#e03535] shadow-[#ff3e3e]/20') 
                : 'bg-blue-600 hover:bg-blue-500 shadow-blue-600/20'
            }`}
          >
            {isCritical 
              ? (shieldActive ? 'Defensive Shield Engaged' : 'Execute Defensive Shield') 
              : 'Continue Monitoring'}
          </button>
        </div>
      </Card>

      {/* INTERNAL RISK DRIVERS */}
      <div className={`transition-all duration-500 ease-in-out ${showTelemetry ? 'flex-[1.5]' : 'flex-none'}`}>
        <Card className="border-t-2 border-t-zinc-800/50">
          <button 
            onClick={() => setShowTelemetry(!showTelemetry)}
            className="w-full flex items-center justify-between mb-2 group"
          >
            <div className="flex items-center gap-3">
              <BrainCircuit size={16} className="text-blue-500" />
              <div className="text-left">
                <h3 className="text-[12px] font-black text-zinc-400 uppercase tracking-widest">Signal Decomposition</h3>
                <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-tight">Drivers behind detection</p>
              </div>
            </div>
            {showTelemetry ? <ChevronUp size={16} className="text-zinc-600" /> : <ChevronDown size={16} className="text-zinc-600" />}
          </button>

          {showTelemetry && (
            <div className="space-y-6 mt-6 animate-in fade-in slide-in-from-top-2 duration-300">
              {risk.keyFactors.map((factor, idx) => (
                <div key={idx} className="group cursor-help">
                  <div className="flex justify-between items-end mb-2">
                    <div className="flex items-center gap-2">
                       <span className={`text-[11px] font-black uppercase tracking-tighter ${factor.status === 'ANOMALOUS' ? 'text-[#ff3e3e]' : 'text-zinc-500'}`}>
                        {factor.label}
                      </span>
                      <HelpCircle size={10} className="text-zinc-800 group-hover:text-zinc-600" />
                    </div>
                    <span className="text-[10px] font-mono text-zinc-700">{factor.score}/100</span>
                  </div>
                  <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-1000 ease-out ${
                        factor.status === 'ANOMALOUS' ? 'bg-[#ff3e3e]' : 
                        factor.status === 'ELEVATED' ? 'bg-amber-500' : 'bg-emerald-500'
                      }`}
                      style={{ width: `${factor.score}%` }}
                    />
                  </div>
                  <div className="flex flex-col gap-1.5 mt-2.5">
                    <div className="flex items-center gap-2">
                       <CornerDownRight size={10} className="text-zinc-800" />
                       <p className="text-[10px] text-zinc-500 font-medium leading-tight">
                        {factor.description}
                       </p>
                    </div>
                    <p className="text-[9px] text-zinc-700 font-bold uppercase tracking-tight ml-4">
                      Why: {factor.why}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};
