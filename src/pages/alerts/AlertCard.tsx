
import React from 'react';
import { Alert } from '../../types/Alert';
import { Badge } from '../../components/common/Badge';
import { Clock, Eye, EyeOff } from 'lucide-react';

interface Props {
  alert: Alert;
  onMarkRead: (id: string) => void;
} 

export const AlertCard: React.FC<Props> = ({ alert, onMarkRead }) => {
  return (
    <div className={`p-5 rounded-xl border transition-all duration-300 ${alert.read ? 'bg-zinc-900/40 border-zinc-800' : 'bg-zinc-900 border-zinc-700 shadow-lg shadow-black/20'}`}>
      <div className="flex flex-col sm:flex-row justify-between gap-4 items-start sm:items-center mb-4">
        <div className="flex items-center gap-3">
          <Badge level={alert.severity} />
          <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{alert.type} DETECTED</span>
        </div>
        <div className="flex items-center gap-2 text-zinc-500">
          <Clock size={14} />
          <span className="text-[10px] font-mono">{alert.timestamp}</span>
        </div>
      </div>

      <h3 className={`text-lg font-bold mb-2 transition-colors ${alert.read ? 'text-zinc-400' : 'text-white'}`}>
        {alert.title}
      </h3>
      <p className="text-sm text-zinc-500 leading-relaxed mb-6">
        {alert.description}
      </p>

      <div className="flex justify-between items-center pt-4 border-t border-zinc-800/50">
        <span className="text-xs font-bold text-zinc-400 font-mono">{alert.symbol}</span>
        {!alert.read && (
          <button 
            onClick={() => onMarkRead(alert.id)}
            className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-blue-400 hover:text-blue-300 transition-colors"
          >
            <Eye size={14} />
            Acknowledge
          </button>
        )}
        {alert.read && (
          <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-zinc-600">
            <EyeOff size={14} />
            Acknowledged
          </div>
        )}
      </div>
    </div>
  );
};
