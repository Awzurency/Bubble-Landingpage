
import React, { useState } from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, ReferenceArea, ReferenceLine, Label
} from 'recharts';
import { StockPricePoint } from '../../types/Stock';
import { Card } from '../../components/common/Card';
import { Maximize2, ShieldAlert, X, Minimize2 } from 'lucide-react';
import { CurrencyConfig } from '../../../App.tsx';

interface Props {
  data: StockPricePoint[];
  currency: CurrencyConfig;
}

const CustomTooltip = ({ active, payload, label, currency }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#121214] border border-zinc-700/50 p-4 rounded-xl shadow-2xl backdrop-blur-xl z-[210]">
        <p className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-2">{label}</p>
        <div className="flex items-center gap-3">
           <div className="w-1 h-6 bg-blue-500 rounded-full"></div>
           <div>
              <p className="text-white text-lg font-mono font-bold">
                {currency.symbol}{(payload[0].value * currency.rate).toLocaleString(undefined, { minimumFractionDigits: 2 })}
              </p>
              <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-tight">Signal Point Value ({currency.code})</p>
           </div>
        </div>
      </div>
    );
  }
  return null;
};

export const PriceChart: React.FC<Props> = ({ data, currency }) => {
  const [isMaximized, setIsMaximized] = useState(false);
  
  const convertedData = data.map(d => ({
    ...d,
    displayPrice: d.price * currency.rate
  }));

  const minPrice = Math.min(...convertedData.map(d => d.displayPrice));
  const maxPrice = Math.max(...convertedData.map(d => d.displayPrice));
  const padding = (maxPrice - minPrice) * 0.15;

  const peakIdx = convertedData.reduce((maxI, el, i, arr) => (el.displayPrice > arr[maxI].displayPrice ? i : maxI), 0);
  const peakTime = convertedData[peakIdx].time;

  const riskZoneStart = convertedData.length > 5 ? convertedData[convertedData.length - 5].time : '';
  const riskZoneEnd = convertedData[convertedData.length - 1].time;

  const ChartContent = () => (
    <div className="flex-1 min-h-0 w-full pt-6 flex flex-col">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={convertedData} margin={{ top: 20, right: 30, left: isMaximized ? 10 : -25, bottom: 0 }}>
          <defs>
            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="4 4" vertical={false} stroke="#27272a" strokeOpacity={0.5} />
          <XAxis 
            dataKey="time" 
            stroke="#52525b" 
            fontSize={10} 
            tickLine={false} 
            axisLine={false} 
            interval={isMaximized ? 2 : 3}
            dy={10}
          />
          <YAxis 
            domain={[minPrice - padding, maxPrice + padding]} 
            stroke="#52525b" 
            fontSize={10} 
            tickLine={false} 
            axisLine={false} 
            tickFormatter={(val) => `${currency.symbol}${val.toLocaleString(undefined, { maximumFractionDigits: 0 })}`}
            dx={-5}
          />
          <Tooltip content={<CustomTooltip currency={currency} />} cursor={{ stroke: '#3f3f46', strokeWidth: 1 }} />
          
          <ReferenceArea 
            x1={riskZoneStart} 
            x2={riskZoneEnd} 
            fill="#ff0000" 
            fillOpacity={0.08} 
            strokeOpacity={0}
          />
          
          <ReferenceLine x={peakTime} stroke="#ff0000" strokeDasharray="3 3">
             <Label 
               value="Speculative Peak" 
               position="top" 
               fill="#ff0000" 
               fontSize={10} 
               fontWeight="bold"
               offset={10}
             />
          </ReferenceLine>

          <Area 
            type="monotone" 
            dataKey="displayPrice" 
            stroke="#3b82f6" 
            strokeWidth={3}
            fillOpacity={1} 
            fill="url(#chartGradient)" 
            animationDuration={1200}
            activeDot={{ r: 6, fill: '#3b82f6', stroke: '#fff', strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>
      
      <div className="flex flex-wrap items-center gap-4 sm:gap-6 mt-6 ml-4 sm:ml-8 flex-none">
         <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-[#ff0000]/10 border border-[#ff0000]/30 rounded"></div>
            <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Expansion Zone</span>
         </div>
         <div className="flex items-center gap-2">
            <div className="w-8 sm:w-10 h-[2px] bg-blue-600"></div>
            <span className="text-[9px] font-bold text-zinc-500 uppercase tracking-widest">Adjusted Price ({currency.code})</span>
         </div>
      </div>
    </div>
  );

  return (
    <>
      <Card 
        className="h-[320px] sm:h-[400px] lg:h-[520px]" 
        title="Speculative Activity Scan" 
        subtitle="Visualizing decoupled price action vs fundamental range"
        headerAction={
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-rose-500/10 border border-[#ff0000]/20 rounded-md">
              <ShieldAlert size={12} className="text-[#ff0000]" />
              <span className="text-[9px] font-black text-[#ff0000] uppercase tracking-widest">Bubble Zone Active</span>
            </div>
            <button 
              onClick={() => setIsMaximized(true)}
              className="p-2 hover:bg-zinc-800 rounded-lg text-zinc-500 transition-colors"
            >
              <Maximize2 size={16} />
            </button>
          </div>
        }
      >
        <ChartContent />
      </Card>

      {isMaximized && (
        <div className="fixed inset-0 z-[200] bg-[#060608] flex flex-col p-4 sm:p-8 animate-in zoom-in-95 duration-300">
           <div className="flex justify-between items-center mb-6 sm:mb-8">
              <div>
                 <h2 className="text-xl sm:text-2xl font-black text-white tracking-tighter uppercase">High-Fidelity Telemetry</h2>
                 <p className="text-zinc-500 text-xs uppercase tracking-widest font-bold">Expanded Cluster Visualization • Protocol v4.2</p>
              </div>
              <button 
                onClick={() => setIsMaximized(false)}
                className="p-3 bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white rounded-2xl transition-all"
              >
                <Minimize2 size={24} />
              </button>
           </div>
           
           <div className="flex-1 bg-zinc-900/20 border border-zinc-800/50 rounded-[32px] p-6 sm:p-10 flex flex-col min-h-0">
             <ChartContent />
           </div>
        </div>
      )}
    </>
  );
};
