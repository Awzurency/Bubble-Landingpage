
import React from 'react';
import { Alert } from '../../types/Alert';
import { AlertCard } from './AlertCard';
import { ShieldAlert, BarChart3, Activity, Zap, History, TrendingUp } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, LineChart, Line } from 'recharts';
import { Card } from '../../components/common/Card';

interface Props {
  alerts: Alert[];
  onMarkAsRead: (id: string) => void;
}

const TREND_DATA = [
  { day: '01', risk: 12, frequency: 4 },
  { day: '02', risk: 18, frequency: 6 },
  { day: '03', risk: 45, frequency: 3 },
  { day: '04', risk: 32, frequency: 9 },
  { day: '05', risk: 88, frequency: 12 },
  { day: '06', risk: 65, frequency: 5 },
  { day: '07', risk: 72, frequency: 7 },
  { day: '08', risk: 30, frequency: 4 },
  { day: '09', risk: 25, frequency: 3 },
  { day: '10', risk: 40, frequency: 8 },
  { day: '11', risk: 95, frequency: 15 },
  { day: '12', risk: 50, frequency: 6 },
];

const MiniSparkline = ({ data, color }: { data: number[], color: string }) => (
  <div className="h-10 w-24">
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data.map((v, i) => ({ v, i }))}>
        <Line 
          type="monotone" 
          dataKey="v" 
          stroke={color} 
          strokeWidth={2} 
          dot={false} 
          animationDuration={1000}
        />
      </LineChart>
    </ResponsiveContainer>
  </div>
);

export const AlertsView: React.FC<Props> = ({ alerts, onMarkAsRead }) => {
  const unreadCount = alerts.filter(a => !a.read).length;

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 space-y-8 pb-12">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tighter uppercase mb-1">Anomaly Perimeter</h1>
          <p className="text-zinc-500 text-sm font-medium">Real-time speculative logs and behavioral trend analysis.</p>
        </div>
        {unreadCount > 0 && (
          <div className="flex items-center gap-3 text-rose-400 bg-rose-500/5 border border-rose-500/20 px-5 py-2.5 rounded-2xl">
            <ShieldAlert size={16} className="animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em]">{unreadCount} Pending Audits</span>
          </div>
        )}
      </header>

      {/* REFINED ANALYTICS DASH */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Card 
          className="lg:col-span-8 h-[320px]" 
          title="Risk Intensity Propagation" 
          subtitle="Frequency vs Normalized Severity (12-Cycle Window)"
          headerAction={
            <div className="flex items-center gap-4">
               <div className="flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-rose-500"></div>
                 <span className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">Risk Index</span>
               </div>
               <div className="flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                 <span className="text-[9px] font-black text-zinc-500 uppercase tracking-widest">Alert Frequency</span>
               </div>
            </div>
          }
        >
          <div className="flex-1 w-full min-h-0 pt-6">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={TREND_DATA} margin={{ top: 0, right: 0, left: -30, bottom: 0 }}>
                <defs>
                  <linearGradient id="riskGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#27272a" strokeOpacity={0.2} />
                <XAxis dataKey="day" axisLine={false} tickLine={false} fontSize={9} stroke="#52525b" dy={10} />
                <YAxis axisLine={false} tickLine={false} fontSize={9} stroke="#52525b" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#09090b', borderColor: '#27272a', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}
                  itemStyle={{ fontSize: '10px', fontWeight: '900', textTransform: 'uppercase' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="risk" 
                  stroke="#f43f5e" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#riskGradient)" 
                  name="Risk Intensity"
                />
                <Area 
                  type="monotone" 
                  dataKey="frequency" 
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  fillOpacity={0} 
                  name="Alert Frequency"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <div className="lg:col-span-4 grid grid-cols-1 gap-4">
           <Card className="flex flex-col justify-center gap-6">
              <div className="flex items-center justify-between">
                <div>
                   <p className="text-[9px] font-black text-zinc-600 uppercase tracking-widest mb-1">Peak Intensity</p>
                   <h4 className="text-2xl font-black text-white font-mono tracking-tighter">95.4</h4>
                </div>
                <MiniSparkline data={[10, 25, 15, 45, 30, 88, 60, 95]} color="#f43f5e" />
              </div>
              <div className="flex items-center justify-between">
                <div>
                   <p className="text-[9px] font-black text-zinc-600 uppercase tracking-widest mb-1">Alert Volume</p>
                   <h4 className="text-2xl font-black text-white font-mono tracking-tighter">152</h4>
                </div>
                <MiniSparkline data={[40, 60, 45, 70, 65, 80, 75, 90]} color="#3b82f6" />
              </div>
              <div className="mt-2 p-3 bg-zinc-900/50 rounded-xl border border-zinc-800/50 flex items-center gap-3">
                 <TrendingUp size={16} className="text-emerald-500" />
                 <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-tight">Perimeter Audit Stability: High</p>
              </div>
           </Card>
           
           <Card className="flex flex-col justify-center text-center">
              <History size={18} className="text-zinc-500 mx-auto mb-2" />
              <p className="text-[9px] font-black text-zinc-600 uppercase tracking-widest mb-1">Last Handshake</p>
              <h4 className="text-xl font-black text-white font-mono tracking-tighter">0.4ms ago</h4>
           </Card>
        </div>
      </section>

      {/* STREAM LIST */}
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <BarChart3 size={18} className="text-zinc-700" />
          <h2 className="text-[10px] font-black text-zinc-600 uppercase tracking-[0.4em]">Audit stream v4.2</h2>
          <div className="flex-1 h-px bg-zinc-900"></div>
        </div>

        {alerts.length === 0 ? (
          <div className="p-24 text-center border border-dashed border-zinc-800 rounded-[32px] bg-zinc-900/10">
            <Activity size={32} className="text-zinc-800 mx-auto mb-4" />
            <p className="text-zinc-600 font-black uppercase tracking-[0.2em] text-[10px]">Scanning... No anomalies detected in current perimeter.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {alerts.map(alert => (
              <AlertCard 
                key={alert.id} 
                alert={alert} 
                onMarkRead={onMarkAsRead} 
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
