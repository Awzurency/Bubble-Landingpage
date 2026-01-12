
import React, { useState, useEffect } from 'react';
import { Mail, Lock, Loader2, Eye, EyeOff, ShieldCheck } from 'lucide-react';

interface Props {
  onSubmit: (email: string, pass: string, rememberMe: boolean) => void;
  onToggle: () => void;
  onForgot: () => void;
  loading: boolean;
}

export const LoginForm: React.FC<Props> = ({ onSubmit, onToggle, onForgot, loading }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{email?: string, password?: string}>({});

  useEffect(() => {
    const savedEmail = localStorage.getItem('bubble_stock_operator_email');
    if (savedEmail) {
      setEmail(savedEmail);
    }
    const wasRemembered = localStorage.getItem('bubble_stock_remember_me') === 'true';
    if (wasRemembered) setRememberMe(true);
  }, []);

  const validate = () => {
    const newErrors: {email?: string, password?: string} = {};
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail) newErrors.email = 'IDENTIFIER REQUIRED';
    else if (!/\S+@\S+\.\S+/.test(normalizedEmail)) newErrors.email = 'INVALID FORMAT';
    
    if (!password) newErrors.password = 'KEY REQUIRED';
    else if (password.length < 6) newErrors.password = 'MIN 6 CHARACTERS';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Strictly disallow spaces in email
    const value = e.target.value.replace(/\s/g, '');
    setEmail(value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      const finalEmail = email.trim().toLowerCase();
      onSubmit(finalEmail, password, rememberMe);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="space-y-1.5">
        <label className="text-[9px] font-black text-zinc-500 uppercase tracking-[0.3em] ml-1">Email</label>
        <div className="relative group">
          <div className="absolute inset-y-0 left-4 flex items-center text-zinc-600 group-focus-within:text-blue-500 transition-colors pointer-events-none">
            <Mail size={16} />
          </div>
          <input 
            type="email" 
            placeholder="operator@bubblestock.ai"
            value={email}
            onChange={handleEmailChange}
            className={`w-full bg-[#09090b] border ${errors.email ? 'border-rose-500/50' : 'border-zinc-800/80'} focus:border-blue-500 focus:bg-black focus:ring-1 focus:ring-blue-500/20 text-zinc-100 px-12 py-3 rounded-xl outline-none transition-all placeholder:text-zinc-800 font-medium text-sm`}
            autoComplete="username"
            spellCheck="false"
          />
        </div>
        {errors.email && <p className="text-[8px] text-rose-500 font-black uppercase tracking-widest ml-1">{errors.email}</p>}
      </div>

      <div className="space-y-1.5">
        <div className="flex justify-between items-center ml-1">
          <label className="text-[9px] font-black text-zinc-500 uppercase tracking-[0.3em]">Password</label>
          <button type="button" onClick={onForgot} className="text-[8px] font-black text-zinc-600 hover:text-blue-400 uppercase tracking-widest transition-colors">Recover</button>
        </div>
        <div className="relative group">
          <div className="absolute inset-y-0 left-4 flex items-center text-zinc-600 group-focus-within:text-blue-500 transition-colors pointer-events-none">
            <Lock size={16} />
          </div>
          <input 
            type={showPassword ? "text" : "password"}
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={`w-full bg-[#09090b] border ${errors.password ? 'border-rose-500/50' : 'border-zinc-800/80'} focus:border-blue-500 focus:bg-black focus:ring-1 focus:ring-blue-500/20 text-zinc-100 px-12 py-3 rounded-xl outline-none transition-all placeholder:text-zinc-800 font-mono text-sm`}
            autoComplete="current-password"
          />
          <button 
            type="button" 
            onClick={() => setShowPassword(!showPassword)}
            className="absolute inset-y-0 right-4 flex items-center text-zinc-700 hover:text-white transition-all"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
        {errors.password && <p className="text-[8px] text-rose-500 font-black uppercase tracking-widest ml-1">{errors.password}</p>}
      </div>

      <div className="flex items-center justify-between px-1">
        <label className="flex items-center gap-2.5 cursor-pointer group">
          <div className="relative flex items-center justify-center">
            <input 
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="peer hidden"
            />
            <div className={`w-4 h-4 rounded border transition-all ${rememberMe ? 'bg-blue-600 border-blue-500' : 'bg-[#09090b] border-zinc-800 group-hover:border-zinc-700'}`}></div>
            <ShieldCheck size={10} className={`absolute text-white transition-opacity ${rememberMe ? 'opacity-100' : 'opacity-0'}`} />
          </div>
          <span className="text-[9px] font-black text-zinc-600 group-hover:text-zinc-400 uppercase tracking-widest transition-colors">Remember Me</span>
        </label>
      </div>

      <div className="pt-2">
        <button 
          disabled={loading}
          className="w-full h-14 bg-white hover:bg-zinc-200 disabled:bg-zinc-900 disabled:text-zinc-700 text-black text-[11px] font-black uppercase tracking-[0.4em] rounded-xl transition-all shadow-xl active:scale-[0.98] flex items-center justify-center gap-3 group/btn"
        >
          {loading ? (
            <Loader2 size={18} className="animate-spin" />
          ) : (
            <>
              Login
              <ShieldCheck size={16} className="text-zinc-400 group-hover/btn:text-blue-600 transition-colors" />
            </>
          )}
        </button>
      </div>

      <div className="text-center">
        <p className="text-[9px] font-black text-zinc-700 uppercase tracking-[0.2em]">
          Don't have an account? <button type="button" onClick={onToggle} className="text-zinc-500 hover:text-blue-400 transition-colors">SIGN UP</button>
        </p>
      </div>
    </form>
  );
};
