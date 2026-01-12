
import React, { useState } from 'react';
import { Stock } from '../../types/Stock'
import { RiskAssessment, RiskLevel } from '../../types/RiskAssessment';
import { MarketOverview } from './MarketOverview';
import { PriceChart } from './PriceChart';
import { RiskIndicator } from './RiskIndicator';
import { WatchlistPanel } from './WatchlistPanel';
import { Bookmark, BookmarkCheck, MoreHorizontal, Radar, AlertTriangle, FileText, Download, Share2, Ban } from 'lucide-react';
import { CurrencyConfig } from '../../../App.tsx';

interface Props {
  stock: Stock;
  risk: RiskAssessment;
  watchlist: string[];
  activeSymbol: string;
  onSelectStock: (symbol: string) => void;
  onToggleWatchlist: (symbol: string) => void;
  onAddWatchlist: (symbol: string) => void;
  onNotification?: (msg: string, type?: 'info' | 'success') => void;
  currency: CurrencyConfig;
}

export const DashboardView: React.FC<Props> = ({ 
  stock, 
  risk, 
  watchlist, 
  activeSymbol, 
  onSelectStock, 
  onToggleWatchlist,
  onAddWatchlist,
  onNotification,
  currency
}) => {
  const [showKebabMenu, setShowKebabMenu] = useState(false);
  const isBookmarked = watchlist.includes(stock.symbol);
  const isCritical = risk.overallLevel === RiskLevel.HIGH;

  const handleKebabAction = (action: string) => {
    setShowKebabMenu(false);
    if (onNotification) {
      onNotification(`${action} process initiated for ${stock.symbol}.`, 'info');
    }
  };

  return (
    <div className="space-y-8">
      {/* GLOBAL COMMAND HEADER */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
           <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 flex-shrink-0 ${isCritical ? 'bg-[#ff0000]/10 border border-[#ff0000]/30 text-[#ff0000]' : 'bg-blue-600/10 border border-blue-500/20 text-blue-500'}`}>
             {isCritical ? <AlertTriangle size={28} className="animate-pulse" /> : <Radar size={28} className="animate-pulse" />}
           </div>
           <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-black text-white tracking-tighter uppercase truncate">{stock.name}</h1>
                <div className="flex-shrink-0 px-2 py-0.5 bg-zinc-800 rounded text-[10px] font-bold text-zinc-500 border border-zinc-700 font-mono">
                  {stock.symbol}
                </div>
              </div>
              <p className="text-zinc-500 text-[11px] font-black uppercase tracking-[0.2em] mt-0.5 truncate">Asset Watch Perimeter v4.2</p>
           </div>
        </div>
        
        <div className="flex items-center gap-3">
          <button 
            onClick={() => onToggleWatchlist(stock.symbol)}
            className={`flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl border transition-all text-[11px] font-black uppercase tracking-widest ${
              isBookmarked 
              ? 'bg-blue-600 border-blue-500 text-white' 
              : 'bg-zinc-800 border-zinc-700 text-zinc-300 hover:bg-zinc-700'
            }`}
          >
            {isBookmarked ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
            <span>{isBookmarked ? 'Pinned' : 'Monitor Asset'}</span>
          </button>
          
          <div className="relative">
            <button 
              onClick={() => setShowKebabMenu(!showKebabMenu)}
              className={`p-2.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-all ${showKebabMenu ? 'bg-zinc-800 text-white' : ''}`}
            >
              <MoreHorizontal size={18} />
            </button>
            
            {showKebabMenu && (
              <>
                <div className="fixed inset-0 z-[100]" onClick={() => setShowKebabMenu(false)}></div>
                <div className="absolute right-0 mt-2 w-56 bg-[#0c0c0e] border border-zinc-800 rounded-2xl shadow-2xl z-[101] py-2 overflow-hidden">
                   <div className="px-4 py-2 mb-1 border-b border-zinc-800/50">
                     <p className="text-[9px] font-black text-zinc-600 uppercase tracking-widest">Commands</p>
                   </div>
                   <button onClick={() => handleKebabAction('Export PDF')} className="w-full px-4 py-2 flex items-center gap-3 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors text-xs font-bold">
                     <FileText size={14} /> Export Audit
                   </button>
                   <button onClick={() => handleKebabAction('Download')} className="w-full px-4 py-2 flex items-center gap-3 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors text-xs font-bold">
                     <Download size={14} /> Raw Data
                   </button>
                   <button onClick={() => handleKebabAction('Share')} className="w-full px-4 py-2 flex items-center gap-3 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors text-xs font-bold">
                     <Share2 size={14} /> Share Intel
                   </button>
                   <button onClick={() => handleKebabAction('Anomaly')} className="w-full px-4 py-2 flex items-center gap-3 text-rose-500 hover:bg-rose-500/5 transition-colors text-xs font-bold border-t border-zinc-800/50 mt-1">
                     <Ban size={14} /> Report Anomaly
                   </button>
                </div>
              </>
            )}
          </div>
        </div>
      </header>

      {/* CORE ANALYSIS */}
      <section>
        <MarketOverview stock={stock} risk={risk} currency={currency} />
      </section>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        <div className="xl:col-span-8 space-y-8">
          <PriceChart data={stock.history} currency={currency} />
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[11px] font-black text-zinc-600 uppercase tracking-[0.2em]">Secondary Asset Perimeter</h2>
              <div className="h-px flex-1 mx-6 bg-zinc-800/40"></div>
            </div>
            <WatchlistPanel 
              symbols={watchlist} 
              activeSymbol={activeSymbol}
              onSelect={onSelectStock}
              onRemove={onToggleWatchlist}
              onAdd={onAddWatchlist}
              currency={currency}
            />
          </div>
        </div>
        
        <div className="xl:col-span-4">
          <RiskIndicator risk={risk} onNotification={onNotification} />
        </div>
      </div>
    </div>
  );
};
