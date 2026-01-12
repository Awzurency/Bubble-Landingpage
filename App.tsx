
import React, { useState, useEffect } from 'react';
import { DashboardController } from '../frontend/src/hooks/DashboardController';
import { AlertsController } from '../frontend/src/hooks/AlertsController';
import { RadarController } from '../frontend/src/hooks/RadarController';
import { SearchController } from '../frontend/src/hooks/SearchController';
import { AuthController } from '../frontend/src/hooks/AuthController';
import { Layout, Shield, Search, Bell, Settings, LogOut, User, Radar, X, AlertTriangle, CheckCircle2, Globe } from 'lucide-react';

export type CurrencyCode = 'USD' | 'PHP' | 'EUR' | 'GBP' | 'JPY';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  rate: number; // vs USD
}

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  'USD': { code: 'USD', symbol: '$', rate: 1 },
  'PHP': { code: 'PHP', symbol: '₱', rate: 56.25 },
  'EUR': { code: 'EUR', symbol: '€', rate: 0.92 },
  'GBP': { code: 'GBP', symbol: '£', rate: 0.79 },
  'JPY': { code: 'JPY', symbol: '¥', rate: 151.40 }
};

const App: React.FC = () => {
  const [isAppLoading, setIsAppLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('bubble_stock_remember_me') === 'true';
  });
  
  const [activeTab, setActiveTab] = useState<'radar' | 'dashboard' | 'alerts' | 'search'>('radar');
  const [selectedSymbol, setSelectedSymbol] = useState('AAPL');
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [globalNotification, setGlobalNotification] = useState<{message: string, type: 'info' | 'success'} | null>(null);
  
  // Currency State
  const [currency, setCurrency] = useState<CurrencyConfig>(() => {
    const saved = localStorage.getItem('bubble_stock_currency') as CurrencyCode;
    return CURRENCIES[saved] || CURRENCIES.USD;
  });

  useEffect(() => {
    localStorage.setItem('bubble_stock_currency', currency.code);
  }, [currency]);

  useEffect(() => {
    if (isAppLoading) {
      const timer = setTimeout(() => setIsAppLoading(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [isAppLoading]);

  const handleLoginSuccess = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    localStorage.removeItem('bubble_stock_remember_me');
    setIsAuthenticated(false);
    setShowLogoutModal(false);
  };

  const handleSelectSymbol = (symbol: string) => {
    setSelectedSymbol(symbol);
    setActiveTab('dashboard');
  };

  const triggerReAudit = () => {
    setIsAppLoading(true);
  };

  const showNotification = (message: string, type: 'info' | 'success' = 'info') => {
    setGlobalNotification({ message, type });
    setTimeout(() => setGlobalNotification(null), 4000);
  };

  if (isAppLoading) {
    return (
      <div className="min-h-screen bg-[#040405] flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-blue-600/5 blur-[120px] rounded-full animate-pulse"></div>
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-20 h-20 bg-blue-600 rounded-[24px] flex items-center justify-center text-white mb-6 animate-bounce shadow-[0_0_50px_rgba(37,99,235,0.4)]">
            <Shield size={40} className="fill-blue-400/20" />
          </div>
          <h1 className="text-3xl font-black tracking-tighter text-white mb-2">BUBBLE<span className="text-blue-500">STOCK</span></h1>
          <div className="flex items-center gap-4 mt-2">
            <div className="w-48 h-1 bg-zinc-900 rounded-full overflow-hidden relative">
              <div className="absolute inset-0 scanner-line"></div>
            </div>
          </div>
          <p className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.4em] mt-4 text-center">Calibrating Perimeter...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <AuthController onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#060608] text-zinc-300 selection:bg-blue-500/30">
      
      {/* GLOBAL NOTIFICATION TOAST - Responsive Fix */}
      {globalNotification && (
        <div className="fixed top-4 sm:top-6 left-1/2 -translate-x-1/2 z-[150] w-[90%] sm:w-auto animate-in slide-in-from-top-4 duration-300">
          <div className={`px-4 sm:px-6 py-3 sm:py-4 rounded-xl sm:rounded-2xl border flex items-center gap-3 sm:gap-4 shadow-2xl backdrop-blur-xl ${
            globalNotification.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' : 'bg-blue-600/10 border-blue-500/30 text-blue-400'
          }`}>
            {globalNotification.type === 'success' ? <CheckCircle2 size={16} /> : <Shield size={16} />}
            <span className="text-[10px] sm:text-xs font-black uppercase tracking-widest leading-tight">{globalNotification.message}</span>
            <button onClick={() => setGlobalNotification(null)} className="ml-auto sm:ml-2 hover:text-white transition-colors">
              <X size={14} />
            </button>
          </div>
        </div>
      )}

      {/* DESKTOP SIDEBAR */}
      <nav className="hidden lg:flex fixed left-0 top-0 bottom-0 lg:w-72 bg-[#09090b] border-r border-zinc-800/60 z-50 flex flex-col items-stretch transition-all duration-500">
        <div className="p-8 flex items-center gap-4 group cursor-pointer" onClick={() => setActiveTab('radar')}>
          <div className="w-10 h-10 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-[0_0_25px_rgba(37,99,235,0.4)] group-hover:scale-105 transition-transform duration-500">
            <Shield size={22} className="fill-blue-400" />
          </div>
          <div>
             <h1 className="text-lg font-black tracking-tighter text-white leading-none uppercase">Bubble Stock</h1>
             <p className="text-[9px] font-bold text-zinc-600 tracking-[0.3em] mt-1 uppercase text-blue-500">Decision Intelligence</p>
          </div>
        </div>

        <div className="flex-1 px-4 py-8 space-y-2 w-full">
          <div className="px-4 mb-4 text-[10px] font-black text-zinc-700 uppercase tracking-[0.2em]">Primary Perimeter</div>
          
          <button onClick={() => setActiveTab('radar')} className={`w-full flex items-center gap-4 px-4 py-3 rounded-2xl transition-all ${activeTab === 'radar' ? 'bg-blue-600/10 text-white ring-1 ring-blue-500/20' : 'text-zinc-500 hover:text-white hover:bg-zinc-900'}`}>
            <Radar size={20} className={activeTab === 'radar' ? 'text-blue-500' : ''} />
            <span className="font-bold text-sm">Bubble Radar</span>
          </button>

          <button onClick={() => setActiveTab('dashboard')} className={`w-full flex items-center gap-4 px-4 py-3 rounded-2xl transition-all ${activeTab === 'dashboard' ? 'bg-blue-600/10 text-white ring-1 ring-blue-500/20' : 'text-zinc-500 hover:text-white hover:bg-zinc-900'}`}>
            <Layout size={20} className={activeTab === 'dashboard' ? 'text-blue-500' : ''} />
            <span className="font-bold text-sm">Asset Watch</span>
          </button>

          <button onClick={() => setActiveTab('alerts')} className={`w-full flex items-center gap-4 px-4 py-3 rounded-2xl transition-all ${activeTab === 'alerts' ? 'bg-rose-600/10 text-white ring-1 ring-rose-500/20' : 'text-zinc-500 hover:text-white hover:bg-zinc-900'}`}>
            <Bell size={20} className={activeTab === 'alerts' ? 'text-rose-500' : ''} />
            <span className="font-bold text-sm">Anomaly Logs</span>
          </button>

          <div className="h-px bg-zinc-800/50 mx-4 my-6"></div>

          <button onClick={() => setActiveTab('search')} className={`w-full flex items-center gap-4 px-4 py-3 rounded-2xl transition-all ${activeTab === 'search' ? 'bg-blue-600/10 text-white ring-1 ring-blue-500/20' : 'text-zinc-500 hover:text-white hover:bg-zinc-900'}`}>
            <Search size={20} className={activeTab === 'search' ? 'text-blue-500' : ''} />
            <span className="font-bold text-sm">Global Audit</span>
          </button>
        </div>

        {/* Currency Switcher in Sidebar */}
        <div className="px-6 mb-4">
           <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                 <Globe size={14} className="text-zinc-500" />
                 <span className="text-[10px] font-black uppercase text-zinc-500 tracking-widest">Base</span>
              </div>
              <select 
                value={currency.code} 
                onChange={(e) => setCurrency(CURRENCIES[e.target.value as CurrencyCode])}
                className="bg-transparent text-[10px] font-black text-white outline-none cursor-pointer"
              >
                 {Object.values(CURRENCIES).map(c => (
                   <option key={c.code} value={c.code} className="bg-[#09090b]">{c.code}</option>
                 ))}
              </select>
           </div>
        </div>

        <div className="p-6 border-t border-zinc-800/50 mt-auto space-y-3">
           <button onClick={() => setShowLogoutModal(true)} className="w-full flex items-center gap-3 px-4 py-3 text-zinc-500 hover:text-rose-500 hover:bg-rose-500/5 rounded-2xl transition-all">
             <LogOut size={18} />
             <span className="font-bold text-sm">Logout Session</span>
           </button>
           <div className="flex items-center gap-3 p-3 rounded-2xl bg-zinc-900/50 hover:bg-zinc-900 cursor-pointer group">
              <div className="w-9 h-9 rounded-xl bg-zinc-800 flex items-center justify-center text-zinc-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                <User size={18} />
              </div>
              <div className="flex-1 overflow-hidden">
                <p className="text-xs font-black text-white truncate">Audit Architect</p>
                <p className="text-[9px] text-zinc-600 uppercase font-black">Admin Access</p>
              </div>
           </div>
        </div>
      </nav>

      {/* MOBILE BOTTOM NAV */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 h-16 bg-[#09090b]/90 backdrop-blur-xl border-t border-zinc-800/60 z-50 flex items-center justify-around px-2">
        <button onClick={() => setActiveTab('radar')} className={`flex flex-col items-center gap-1 ${activeTab === 'radar' ? 'text-blue-500' : 'text-zinc-600'}`}>
          <Radar size={18} />
          <span className="text-[9px] font-bold uppercase tracking-widest">Radar</span>
        </button>
        <button onClick={() => setActiveTab('search')} className={`flex flex-col items-center gap-1 ${activeTab === 'search' ? 'text-blue-500' : 'text-zinc-600'}`}>
          <Search size={18} />
          <span className="text-[9px] font-bold uppercase tracking-widest">Audit</span>
        </button>
        <button onClick={() => setActiveTab('dashboard')} className={`flex flex-col items-center gap-1 ${activeTab === 'dashboard' ? 'text-blue-500' : 'text-zinc-600'}`}>
          <Layout size={18} />
          <span className="text-[9px] font-bold uppercase tracking-widest">Dash</span>
        </button>
        <button onClick={() => setActiveTab('alerts')} className={`flex flex-col items-center gap-1 ${activeTab === 'alerts' ? 'text-rose-500' : 'text-zinc-600'}`}>
          <Bell size={18} />
          <span className="text-[9px] font-bold uppercase tracking-widest">Logs</span>
        </button>
        <button onClick={() => setShowLogoutModal(true)} className="flex flex-col items-center gap-1 text-zinc-600">
          <LogOut size={18} />
          <span className="text-[9px] font-bold uppercase tracking-widest">Exit</span>
        </button>
      </nav>

      <main className="flex-1 lg:ml-72 pb-20 lg:pb-0 min-w-0 overflow-x-hidden">
        <div className="h-16 lg:h-20 px-4 lg:px-12 flex items-center justify-between border-b border-zinc-800/50 bg-[#060608]/80 backdrop-blur-xl sticky top-0 z-40">
           <div className="flex items-center gap-2 px-2 sm:px-3 py-1 bg-zinc-900 rounded-lg border border-zinc-800">
             <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
             <span className="text-[9px] sm:text-[10px] font-black text-zinc-400 uppercase tracking-widest">Network Secure</span>
           </div>
           
           <div className="flex items-center gap-3">
             <div className="lg:hidden">
               <select 
                 value={currency.code} 
                 onChange={(e) => setCurrency(CURRENCIES[e.target.value as CurrencyCode])}
                 className="bg-zinc-900 border border-zinc-800 rounded-lg px-2 py-1 text-[10px] font-black text-white outline-none"
               >
                  {Object.values(CURRENCIES).map(c => (
                    <option key={c.code} value={c.code}>{c.code}</option>
                  ))}
               </select>
             </div>
             <button onClick={triggerReAudit} className="px-3 sm:px-5 py-1.5 sm:py-2 bg-white text-black text-[9px] sm:text-[10px] font-black rounded-lg sm:rounded-xl hover:bg-zinc-200 transition-all shadow-xl active:scale-95">
               RE-AUDIT
             </button>
           </div>
        </div>

        <div className="p-4 lg:p-12 max-w-[1600px] mx-auto overflow-hidden">
          {activeTab === 'radar' && <RadarController onSelectSymbol={handleSelectSymbol} onNotification={showNotification} />}
          {activeTab === 'dashboard' && <DashboardController defaultSymbol={selectedSymbol} onNotification={showNotification} currency={currency} />}
          {activeTab === 'alerts' && <AlertsController />}
          {activeTab === 'search' && <SearchController onSelectSymbol={handleSelectSymbol} />}
        </div>

        <footer className="mt-20 p-8 border-t border-zinc-800/50 bg-[#09090b]/40">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
               <Shield size={18} className="text-blue-500" />
               <span className="text-xs font-black text-white tracking-widest uppercase">Bubble Stock Defense Systems</span>
            </div>
            <p className="text-zinc-600 text-[9px] uppercase tracking-widest font-medium max-w-lg leading-relaxed text-center">
              Speculative detection and bubble probability analysis. Protocol version 4.2. 
              Always audit signal components before execution.
            </p>
          </div>
        </footer>
      </main>

      {/* LOGOUT CONFIRMATION MODAL */}
      {showLogoutModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowLogoutModal(false)}></div>
          <div className="relative bg-[#0c0c0e] border border-zinc-800 w-full max-w-md rounded-[24px] sm:rounded-[32px] overflow-hidden shadow-2xl animate-in zoom-in-95 fade-in duration-300">
            <div className="p-6 sm:p-8">
              <div className="w-12 h-12 sm:w-16 sm:h-16 bg-rose-500/10 border border-rose-500/20 rounded-2xl flex items-center justify-center text-rose-500 mb-4 sm:mb-6">
                <AlertTriangle size={28} />
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight uppercase mb-2">Terminate Session?</h2>
              <p className="text-zinc-500 text-[13px] sm:text-sm font-medium leading-relaxed">
                Are you sure you want to exit the Bubble Stock perimeter? Active monitors will continue in background, but real-time telemetry will pause.
              </p>
            </div>
            <div className="p-6 sm:p-8 bg-zinc-900/30 border-t border-zinc-800/50 flex gap-3 sm:gap-4">
              <button 
                onClick={() => setShowLogoutModal(false)}
                className="flex-1 px-4 sm:px-6 py-3 sm:py-4 rounded-xl bg-zinc-800 text-zinc-300 text-[10px] sm:text-[11px] font-black uppercase tracking-widest hover:bg-zinc-700 transition-all"
              >
                Cancel
              </button>
              <button 
                onClick={handleLogout}
                className="flex-1 px-4 sm:px-6 py-3 sm:py-4 rounded-xl bg-rose-600 text-white text-[10px] sm:text-[11px] font-black uppercase tracking-widest hover:bg-rose-500 transition-all shadow-lg shadow-rose-600/20"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
