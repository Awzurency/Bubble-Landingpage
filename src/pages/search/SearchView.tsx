
import React, { useState, useMemo } from 'react';
import { Search, Filter, ShieldAlert, TrendingUp, Info, ArrowUpRight, Zap, Target } from 'lucide-react';
import { Card } from '../../components/common/Card';
import { RadarAsset, RiskLevel } from '../../types/RiskAssessment';

interface Props {
  assets: RadarAsset[];
  onSelect: (symbol: string) => void;
}

export const SearchView: React.FC<Props> = ({ assets, onSelect }) => {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'ALL' | 'CRITICAL' | 'STABLE'>('ALL');

  const filteredAssets = useMemo(() => {
    return assets
      .filter(asset => {
        const matchesQuery = asset.symbol.toLowerCase().includes(query.toLowerCase()) || 
                             asset.name.toLowerCase().includes(query.toLowerCase());
        const matchesFilter = filter === 'ALL' || 
                             (filter === 'CRITICAL' && asset.level === RiskLevel.HIGH) ||
                             (filter === 'STABLE' && asset.level === RiskLevel.LOW);
        return matchesQuery && matchesFilter;
      })
      .sort((a, b) => b.probability - a.probability);
  }, [assets, query, filter]);

  const criticalCount = assets.filter(a => a.level === RiskLevel.HIGH).length;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-8">
      {/* SEARCH COMMAND BAR */}
      <section className="relative">
        <div className="absolute inset-y-0 left-6 flex items-center pointer-events-none">
          <Search size={24} className="text-zinc-600" />
        </div>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Global Asset Audit: Enter symbol or name..."
          className="w-full bg-[#0f0f11] border border-zinc-800 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/20 text-white text-base sm:text-xl font-medium px-14 sm:px-16 py-6 sm:py-8 rounded-2xl sm:rounded-3xl outline-none transition-all placeholder:text-zinc-700 shadow-2xl"
        />
        <div className="absolute inset-y-0 right-6 hidden sm:flex items-center gap-3">
           <div className="px-3 py-1 bg-zinc-900 border border-zinc-800 rounded-lg flex items-center gap-2">
              <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Shortcut:</span>
              <kbd className="text-[10px] font-mono text-zinc-400 bg-zinc-800 px-1.5 rounded">⌘K</kbd>
           </div>
        </div>
      </section>

      {/* QUICK STATUS & FILTERS */}
      <div className="flex flex-col lg:flex-row gap-4 sm:gap-6">
        <div className="flex flex-wrap gap-2 sm:gap-3">
           <button 
             onClick={() => setFilter('ALL')}
             className={`px-4 sm:px-6 py-2 sm:py-3 rounded-xl sm:rounded-2xl text-[10px] sm:text-[11px] font-black uppercase tracking-widest transition-all ${filter === 'ALL' ? 'bg-zinc-800 text-white border-zinc-700 border' : 'bg-transparent text-zinc-600 border-transparent border hover:bg-zinc-900/50'}`}
           >
             All Assets
           </button>
           <button 
             onClick={() => setFilter('CRITICAL')}
             className={`px-4 sm:px-6 py-2 sm:py-3 rounded-xl sm:rounded-2xl text-[10px] sm:text-[11px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${filter === 'CRITICAL' ? 'bg-[#ff3e3e]/20 text-[#ff3e3e] border-[#ff3e3e]/30 border' : 'bg-transparent text-zinc-600 border-transparent border hover:bg-zinc-900/50'}`}
           >
             <ShieldAlert size={14} />
             Critical ({criticalCount})
           </button>
           <button 
             onClick={() => setFilter('STABLE')}
             className={`px-4 sm:px-6 py-2 sm:py-3 rounded-xl sm:rounded-2xl text-[10px] sm:text-[11px] font-black uppercase tracking-widest transition-all flex items-center gap-2 ${filter === 'STABLE' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20 border' : 'bg-transparent text-zinc-600 border-transparent border hover:bg-zinc-900/50'}`}
           >
             Stable
           </button>
        </div>
        
        <div className="flex items-center gap-4 px-4 sm:px-6 py-3 bg-zinc-900/40 border border-zinc-800/50 rounded-xl sm:rounded-2xl ml-auto lg:ml-0">
           <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Active Coverage</span>
           </div>
           <div className="h-4 w-px bg-zinc-800"></div>
           <span className="text-[10px] font-black text-zinc-600 uppercase tracking-widest italic">Live Audit</span>
        </div>
      </div>

      {/* AUDIT RESULTS */}
      <div className="grid grid-cols-1 gap-4">
        {filteredAssets.length === 0 ? (
          <div className="p-20 text-center border-2 border-dashed border-zinc-800 rounded-3xl">
             <Search size={40} className="text-zinc-700 mx-auto mb-4" />
             <p className="text-zinc-500 font-medium">No monitored assets found.</p>
          </div>
        ) : (
          filteredAssets.map(asset => (
            <div 
              key={asset.symbol}
              onClick={() => onSelect(asset.symbol)}
              className="group bg-[#0f0f11] border border-zinc-800/60 p-5 sm:p-6 rounded-2xl sm:rounded-3xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 hover:border-zinc-700 hover:bg-[#121215] transition-all cursor-pointer shadow-xl"
            >
              {/* ASSET HEADER */}
              <div className="flex items-center gap-4 sm:gap-6 w-full sm:w-auto">
                 <div className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl flex items-center justify-center transition-all flex-shrink-0 ${asset.level === RiskLevel.HIGH ? 'bg-[#ff3e3e]/10 text-[#ff3e3e]' : 'bg-blue-600/10 text-blue-500'}`}>
                    <Target size={24} />
                 </div>
                 <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 sm:gap-3">
                       <h4 className="text-lg sm:text-xl font-black text-white font-mono tracking-tighter truncate">{asset.symbol}</h4>
                       <span className="px-1.5 py-0.5 bg-zinc-800 text-[8px] sm:text-[9px] font-black text-zinc-500 rounded border border-zinc-700 uppercase tracking-widest">NYSE</span>
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-500 font-medium uppercase tracking-tight truncate">{asset.name}</p>
                 </div>
              </div>

              {/* METRICS & ACTION */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6 sm:gap-12 w-full sm:w-auto border-t sm:border-t-0 border-zinc-800/50 pt-5 sm:pt-0">
                 
                 {/* METRIC GRID FOR MOBILE */}
                 <div className="grid grid-cols-2 gap-4 sm:flex sm:flex-row sm:gap-12">
                   <div className="text-left">
                      <p className="text-[10px] font-black text-zinc-600 uppercase tracking-widest mb-1">Bubble Risk</p>
                      <div className="flex items-center gap-2">
                         <span className={`text-xl sm:text-2xl font-black font-mono tracking-tighter ${asset.level === RiskLevel.HIGH ? 'text-[#ff3e3e]' : 'text-emerald-500'}`}>
                           {asset.probability}%
                         </span>
                         <div className={`w-1.5 h-1.5 rounded-full ${asset.level === RiskLevel.HIGH ? 'bg-[#ff3e3e] shadow-[0_0_8px_#ff3e3e]' : 'bg-emerald-500'}`}></div>
                      </div>
                   </div>

                   <div className="text-left">
                      <p className="text-[10px] font-black text-zinc-600 uppercase tracking-widest mb-1">Disconnect</p>
                      <div className="flex items-center gap-2">
                         <span className="text-lg sm:text-xl font-black text-zinc-300 font-mono tracking-tighter">{asset.valuationDisconnect.toFixed(1)}</span>
                         <TrendingUp size={14} className={asset.valuationDisconnect > 50 ? 'text-amber-500' : 'text-zinc-600'} />
                      </div>
                   </div>
                 </div>

                 {/* ACTION BUTTON */}
                 <div className="w-full sm:w-auto">
                    <button className="w-full sm:w-auto px-6 py-3 bg-zinc-800 group-hover:bg-blue-600 group-hover:text-white text-zinc-400 text-[10px] sm:text-[11px] font-black uppercase tracking-widest rounded-xl sm:rounded-2xl transition-all flex items-center justify-center gap-2">
                       Full Audit <ArrowUpRight size={14} />
                    </button>
                 </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* SEARCH INSIGHTS FOOTER */}
      <Card className="bg-blue-600/5 border-blue-500/10">
         <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
            <div className="w-12 h-12 bg-blue-600/20 rounded-2xl flex items-center justify-center text-blue-500 flex-shrink-0">
               <Zap size={20} />
            </div>
            <div className="text-center sm:text-left">
               <h5 className="text-xs font-black text-white uppercase tracking-widest mb-1">Pro Search Tip</h5>
               <p className="text-[10px] sm:text-[11px] text-zinc-500 leading-relaxed max-w-2xl">
                 You can filter assets by sector or speculative behavior using keywords like <span className="text-white italic">"momentum divergence"</span> or <span className="text-white italic">"retail frenzy"</span>. Sentinel cross-references social volume with ticker sentiment for high-fidelity detection.
               </p>
            </div>
         </div>
      </Card>
    </div>
  );
};
