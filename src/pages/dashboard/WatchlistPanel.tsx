
import React from 'react';
import { Card } from '../../components/common/Card';
import { LineChart, Line, ResponsiveContainer, YAxis } from 'recharts';
import { X, Plus, Zap } from 'lucide-react';
import { fetchInitialStock } from '../../services/marketService';
import { CurrencyConfig } from '../../../App.tsx';

interface WatchlistPanelProps {
  symbols: string[];
  activeSymbol: string;
  onSelect: (symbol: string) => void;
  onRemove: (symbol: string) => void;
  onAdd: (symbol: string) => void;
  currency: CurrencyConfig;
}

export const WatchlistPanel: React.FC<WatchlistPanelProps> = ({ symbols, activeSymbol, onSelect, onRemove, onAdd, currency }) => {
  const handleAddClick = () => {
    const symbol = prompt("Enter Ticker Symbol to Monitor (e.g. AMZN, META, NFLX, SOL, ADA):");
    if (symbol && symbol.trim()) {
      onAdd(symbol.trim().toUpperCase());
    }
  };

  return (
    <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
      {symbols.map(symbol => {
        const mockData = fetchInitialStock(symbol);
        const isPositive = mockData.changePercent >= 0;
        const isActive = activeSymbol === symbol;
        const displayPrice = mockData.currentPrice * currency.rate;
        
        return (
          <div 
            key={symbol}
            onClick={() => onSelect(symbol)}
            className={`group relative p-4 sm:p-5 rounded-2xl border transition-all duration-500 cursor-pointer overflow-hidden ${
              isActive 
              ? 'bg-[#18181b] border-blue-500/50 ring-1 ring-blue-500/20' 
              : 'bg-[#0f0f11] border-zinc-800/60 hover:border-zinc-700 hover:bg-zinc-900/30'
            }`}
          >
            {/* Hover Background Accent */}
            <div className={`absolute top-0 right-0 w-24 h-24 blur-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-700 ${isPositive ? 'bg-emerald-500' : 'bg-rose-500'}`}></div>

            <button 
              onClick={(e) => { e.stopPropagation(); onRemove(symbol); }}
              className="absolute top-2 right-2 p-1.5 text-zinc-700 hover:text-rose-400 opacity-0 group-hover:opacity-100 transition-all rounded-lg hover:bg-rose-500/10"
            >
              <X size={14} />
            </button>

            <div className="flex justify-between items-start mb-4 relative z-10">
              <div className="space-y-0.5 min-w-0">
                <div className="flex items-center gap-1.5">
                  <h4 className={`font-black tracking-tighter text-base sm:text-lg font-mono truncate ${isActive ? 'text-blue-400' : 'text-white'}`}>{symbol}</h4>
                  {isActive && <Zap size={10} className="text-blue-500 fill-blue-500 flex-shrink-0" />}
                </div>
                <p className="text-[9px] sm:text-[10px] text-zinc-500 font-bold uppercase truncate w-full tracking-tight">{mockData.name}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-xs sm:text-sm font-black text-white font-mono tracking-tighter">
                  {currency.symbol}{displayPrice.toLocaleString(undefined, { minimumFractionDigits: displayPrice < 1 ? 2 : 1, maximumFractionDigits: 2 })}
                </p>
                <p className={`text-[9px] sm:text-[10px] font-black tracking-tight ${isPositive ? 'text-emerald-500' : 'text-rose-500'}`}>
                  {isPositive ? '▲' : '▼'} {Math.abs(mockData.changePercent)}%
                </p>
              </div>
            </div>

            <div className="h-10 sm:h-12 w-full mt-2 relative z-10">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={mockData.history}>
                  <YAxis domain={['auto', 'auto']} hide />
                  <Line 
                    type="monotone" 
                    dataKey="price" 
                    stroke={isPositive ? '#10b981' : '#f43f5e'} 
                    strokeWidth={isActive ? 3 : 2} 
                    dot={false} 
                    animationDuration={1500}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            
            {isActive && (
              <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-500"></div>
            )}
          </div>
        );
      })}
      
      <button 
        onClick={handleAddClick}
        className="flex flex-col items-center justify-center p-4 rounded-2xl border-2 border-dashed border-zinc-800 hover:border-zinc-700 hover:bg-zinc-900/20 transition-all group min-h-[120px] sm:min-h-[140px]"
      >
         <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-600 group-hover:text-white group-hover:border-zinc-600 transition-all mb-2">
           <Plus size={18} />
         </div>
         <span className="text-[9px] sm:text-[10px] font-black text-zinc-600 uppercase tracking-[0.2em] group-hover:text-zinc-400 transition-colors">Add More</span>
      </button>
    </div>
  );
};
