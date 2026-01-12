
import React, { useState } from 'react';
import { Mail, Loader2, Send, ShieldQuestion } from 'lucide-react';

interface Props {
  onSubmit: (email: string) => void;
  loading: boolean;
}

export const ForgotPasswordForm: React.FC<Props> = ({ onSubmit, loading }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      setError('A valid protocol identifier is required.');
      return;
    }
    setError(null);
    onSubmit(email);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="text-center space-y-3">
         <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-zinc-950 border border-zinc-800 text-blue-500 mb-2">
            <ShieldQuestion size={24} />
         </div>
         <h3 className="text-white font-black text-lg tracking-tight uppercase">Recover your password</h3>
         <p className="text-[10px] text-zinc-600 leading-relaxed font-bold uppercase tracking-widest max-w-[240px] mx-auto">
           Enter email address to receive reset code.
         </p>
      </div>

      <div className="space-y-2">
        <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.25em] ml-1">Registered email</label>
        <div className="relative group">
          <div className="absolute inset-y-0 left-4 flex items-center text-zinc-600 group-focus-within:text-blue-500 transition-colors pointer-events-none">
            <Mail size={16} />
          </div>
          <input 
            type="email" 
            placeholder="operator@sentinel.ai"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`w-full bg-zinc-950/40 border ${error ? 'border-rose-500/50' : 'border-zinc-800/80'} focus:border-blue-500/50 focus:bg-zinc-950 focus:ring-4 focus:ring-blue-500/10 text-zinc-100 px-12 py-3.5 rounded-xl outline-none transition-all placeholder:text-zinc-700 font-medium text-[14px]`}
          />
        </div>
        {error && <p className="text-[9px] text-rose-500 font-black uppercase tracking-wider ml-1">{error}</p>}
      </div>

      <div className="pt-2">
        <button 
          disabled={loading}
          className="w-full h-14 bg-zinc-800 hover:bg-zinc-700 disabled:bg-zinc-900 disabled:text-zinc-800 text-white text-[11px] font-black uppercase tracking-[0.3em] rounded-xl transition-all shadow-xl active:scale-[0.98] flex items-center justify-center gap-3 border border-zinc-700/50"
        >
          {loading ? <Loader2 size={18} className="animate-spin" /> : (
            <>
              SEND code
              <Send size={14} />
            </>
          )}
        </button>
      </div>
    </form>
  );
};
