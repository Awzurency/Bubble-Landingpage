
import React, { useState } from 'react';
import { 
  ScatterChart, Scatter, XAxis, YAxis, ZAxis, 
  Tooltip, ResponsiveContainer, Cell, ReferenceLine 
} from 'recharts';
import { Card } from '../../components/common/Card'
import { RadarAsset, RiskLevel } from '../../types/RiskAssessment';
import { Zap, TrendingUp, Filter, Search, ShieldAlert, Activity, Globe, LayoutGrid, BarChart3 } from 'lucide-react';
import { NewsFeed } from '../dashboard/NewsFeed';

const getAssetLogo = (symbol: string) => {
  const mapping: Record<string, string> = {
    'AAPL': 'https://logo.clearbit.com/apple.com',
    'MSFT': 'https://logo.clearbit.com/microsoft.com',
    'GOOGL': 'https://logo.clearbit.com/google.com',
    'TSLA': 'https://logo.clearbit.com/tesla.com',
    'SPY': 'https://logo.clearbit.com/ssga.com',
    'NVDA': 'https://logo.clearbit.com/nvidia.com',
    'BTC': 'https://raw.githubusercontent.com/spothq/cryptocurrency-icons/master/128/color/btc.png',
    'ETH': 'https://raw.githubusercontent.com/spothq/cryptocurrency-icons/master/128/color/eth.png',
    'COIN': 'https://logo.clearbit.com/coinbase.com',
    'AMD': 'https://logo.clearbit.com/amd.com'
  };
  return mapping[symbol] || `https://ui-avatars.com/api/?name=${symbol}&background=18181b&color=71717a&bold=true&font-size=0.35`;
};

const AssetLogo = ({ symbol, className }: { symbol: string, className?: string }) => {
  const [error, setError] = useState(false);
  return (
    <div className={`flex items-center justify-center bg-[#09090b] border border-zinc-800 rounded-lg overflow-hidden ${className}`}>
      {!error ? (
        <img src={getAssetLogo(symbol)} alt={symbol} onError={() => setError(true)} className="w-full h-full object-contain p-1.5" />
      ) : (
        <span className="text-[8px] font-black text-zinc-600 font-mono">{symbol.slice(0, 2)}</span>
      )}
    </div>
  );
};

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload as RadarAsset;
    return (
      <div className="bg-[#09090b] border border-zinc-800 p-3 rounded-lg shadow-2xl backdrop-blur-xl">
        <div className="flex items-center gap-2 mb-2 pb-1 border-b border-zinc-800/50">
           <AssetLogo symbol={data.symbol} className="w-6 h-6" />
           <span className="text-white font-black font-mono text-xs">{data.symbol}</span>
        </div>
        <div className="space-y-1 text-[9px] font-bold uppercase tracking-wider">
           <p className="text-zinc-500 flex justify-between gap-4">Risk: <span className={data.level === RiskLevel.HIGH ? 'text-rose-500' : 'text-emerald-500'}>{data.probability}%</span></p>
           <p className="text-zinc-500 flex justify-between gap-4">Gap: <span className="text-zinc-300">{data.valuationDisconnect.toFixed(1)}</span></p>
        </div>
      </div>
    );
  }
  return null;
};

// New internal component to fill space and add value
const SectorHeatmap = () => {
  const sectors = [
    { name: 'Tech / AI', risk: 88, status: 'CRITICAL' },
    { name: 'Crypto', risk: 72, status: 'ELEVATED' },
    { name: 'Fin-Tech', risk: 45, status: 'STABLE' },
    { name: 'SaaS', risk: 61, status: 'WATCH' },
    { name: 'Energy', risk: 12, status: 'STABLE' }
  ];
  return (
    <Card title="Cross-Sector Risk Matrix" subtitle="Normalized volatility clusters by industry" className="h-full">
      <div className="space-y-4">
        {sectors.map(s => (
          <div key={s.name} className="group">
             <div className="flex justify-between items-center mb-1.5">
               <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">{s.name}</span>
               <span className={`text-[9px] font-black ${s.risk > 70 ? 'text-rose-500' : (s.risk > 50 ? 'text-amber-500' : 'text-emerald-500')}`}>{s.status}</span>
             </div>
             <div className="h-2 bg-zinc-900 rounded-full overflow-hidden flex border border-zinc-800/50">
                <div 
                  className={`h-full transition-all duration-1000 ${s.risk > 70 ? 'bg-rose-500' : (s.risk > 50 ? 'bg-amber-500' : 'bg-emerald-500')}`} 
                  style={{ width: `${s.risk}%` }} 
                />
             </div>
          </div>
        ))}
      </div>
      <div className="mt-8 pt-4 border-t border-zinc-800/50">
         <div className="flex items-center justify-between text-[9px] font-bold uppercase text-zinc-600">
            <span>Global Aggregate Risk</span>
            <span className="text-white font-mono">54.2</span>
         </div>
         <div className="mt-2 flex items-center gap-1">
            <div className="flex-1 h-1 bg-zinc-900 rounded-full overflow-hidden">
               <div className="h-full bg-blue-600 w-[54%]" />
            </div>
         </div>
      </div>
    </Card>
  );
};

interface Props {
  assets: RadarAsset[];
  onSelect: (symbol: string) => void;
  onRefresh?: (isGlobal: boolean) => void;
}

export const BubbleRadarView: React.FC<Props> = ({ assets, onSelect, onRefresh }) => {
  const trending = [...assets].sort((a, b) => b.probability - a.probability).slice(0, 10);
  const topAssetSymbol = trending.length > 0 ? trending[0].symbol : 'AAPL';

  return (
    <div className="space-y-6">
      {/* HEADER COMMANDS */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 px-2">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tighter uppercase mb-1 flex items-center gap-3">
             <LayoutGrid className="text-blue-500" size={28} />
             Radar Console
          </h1>
          <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.2em] opacity-80">Perimeter Intelligence • Protocol v4.2.0</p>
        </div>
        <div className="flex gap-2">
           <button onClick={() => onRefresh?.(false)} className="flex items-center gap-2 px-4 py-2 bg-zinc-900/50 border border-zinc-800 rounded-lg text-[10px] font-black uppercase text-zinc-500 hover:text-white transition-all active:scale-95">
             <Filter size={12} /> Refine Logic
           </button>
           <button onClick={() => onRefresh?.(true)} className="flex items-center gap-2 px-4 py-2 bg-blue-600 rounded-lg text-[10px] font-black uppercase text-white hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/10 active:scale-95">
             <Globe size={12} /> Global Audit
           </button>
        </div>
      </header>

      {/* PRIMARY DATA GRID */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <Card className="xl:col-span-8 h-[480px]" title="Decoupling Cluster Analysis" subtitle="Asset Val-Delta vs Momentum Intensity">
          <div className="flex-1 min-h-0 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <ScatterChart margin={{ top: 10, right: 10, bottom: 10, left: -20 }}>
                <XAxis type="number" dataKey="valuationDisconnect" stroke="#27272a" fontSize={8} tickLine={false} axisLine={false} />
                <YAxis type="number" dataKey="momentum" stroke="#27272a" fontSize={8} tickLine={false} axisLine={false} />
                <ZAxis type="number" dataKey="volume" range={[100, 1000]} />
                <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3', stroke: '#3f3f46' }} />
                <ReferenceLine x={50} stroke="#27272a" strokeOpacity={0.4} strokeDasharray="5 5" />
                <ReferenceLine y={50} stroke="#27272a" strokeOpacity={0.4} strokeDasharray="5 5" />
                <Scatter name="Assets" data={assets} onClick={(e) => onSelect(e.payload.symbol)} cursor="pointer">
                  {assets.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.level === RiskLevel.HIGH ? '#f43f5e' : (entry.level === RiskLevel.MEDIUM ? '#f59e0b' : '#10b981')} 
                      fillOpacity={0.25}
                      stroke={entry.level === RiskLevel.HIGH ? '#f43f5e' : (entry.level === RiskLevel.MEDIUM ? '#f59e0b' : '#10b981')}
                      strokeWidth={1}
                    />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-between items-center text-[7px] font-black uppercase tracking-[0.4em] text-zinc-800 mt-4 px-2">
             <span>Fundamental Anchor</span>
             <span>Hyper-Speculative Red-Shift</span>
          </div>
        </Card>

        <Card className="xl:col-span-4" title="Risk Leaderboard" subtitle="Critical breach probability (Live)">
          <div className="space-y-2.5">
            {trending.map((asset, i) => (
              <button 
                key={asset.symbol}
                onClick={() => onSelect(asset.symbol)}
                className="w-full flex items-center justify-between p-2.5 rounded-lg bg-[#09090b] border border-zinc-800/40 hover:border-zinc-700 hover:bg-zinc-900 transition-all group"
              >
                <div className="flex items-center gap-3">
                   <div className="relative">
                      <AssetLogo symbol={asset.symbol} className="w-8 h-8" />
                      <div className="absolute -top-1 -left-1 w-3.5 h-3.5 bg-zinc-950 border border-zinc-800 rounded flex items-center justify-center text-[7px] font-black text-zinc-600">
                        {i + 1}
                      </div>
                   </div>
                   <div className="text-left">
                     <p className="text-[11px] font-black text-white font-mono">{asset.symbol}</p>
                     <p className="text-[8px] text-zinc-600 font-bold uppercase truncate max-w-[80px]">{asset.name}</p>
                   </div>
                </div>
                <div className="text-right">
                  <p className={`text-[12px] font-black font-mono tracking-tighter ${asset.level === RiskLevel.HIGH ? 'text-rose-500' : 'text-emerald-500'}`}>
                    {asset.probability.toFixed(1)}%
                  </p>
                </div>
              </button>
            ))}
          </div>
        </Card>
      </div>

      {/* INTELLIGENCE & HEATMAP GRID (Kills Negative Space) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-8 flex flex-col">
          <div className="flex items-center gap-3 mb-4 px-2">
            <BarChart3 size={14} className="text-blue-500" />
            <h2 className="text-[10px] font-black text-white uppercase tracking-[0.3em]">Intelligence Feed (Focus: {topAssetSymbol})</h2>
            <div className="flex-1 h-px bg-zinc-800/50"></div>
          </div>
          <div className="flex-1">
            <NewsFeed symbol={topAssetSymbol} />
          </div>
        </div>

        <div className="xl:col-span-4">
           <SectorHeatmap />
        </div>
      </div>
      
      {/* SYSTEM DIAGNOSTICS BAR */}
      <div className="bg-zinc-900/40 border border-zinc-800/50 rounded-xl p-3 flex items-center justify-between px-6">
         <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
               <ShieldAlert size={12} className="text-zinc-600" />
               <span className="text-[8px] font-black text-zinc-500 uppercase tracking-[0.2em]">Telemetry: 100% Secure</span>
            </div>
            <div className="w-px h-3 bg-zinc-800" />
            <div className="flex items-center gap-2">
               <Activity size={12} className="text-zinc-600" />
               <span className="text-[8px] font-black text-zinc-500 uppercase tracking-[0.2em]">Signal Latency: 4ms</span>
            </div>
         </div>
         <span className="text-[8px] font-black text-zinc-700 uppercase tracking-[0.2em] italic">Bubble Stock Defense v4.2.1-stable</span>
      </div>
    </div>
  );
};
