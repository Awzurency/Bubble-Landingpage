
import React, { useState } from 'react';
import { Mail, Lock, Loader2, UserPlus, CheckCircle2, Eye, EyeOff, ShieldCheck } from 'lucide-react';

interface Props {
  onSubmit: (email: string, pass: string) => void;
  loading: boolean;
}

export const SignUpForm: React.FC<Props> = ({ onSubmit, loading }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors] = useState<{email?: string, password?: string, confirm?: string}>({});

  const validate = () => {
    const newErrors: any = {};
    const normalizedEmail = email.trim().toLowerCase();
    
    if (!normalizedEmail) newErrors.email = 'IDENTIFIER REQUIRED';
    else if (!/\S+@\S+\.\S+/.test(normalizedEmail)) newErrors.email = 'INVALID FORMAT';
    
    if (!password) newErrors.password = 'KEY REQUIRED';
    else if (password.length < 8) newErrors.password = 'MIN 8 CHARS';
    else if (!/[A-Z]/.test(password)) newErrors.password = 'NEED UPPERCASE';
    else if (!/[0-9]/.test(password)) newErrors.password = 'NEED NUMBER';
    
    if (password !== confirm) newErrors.confirm = 'MISMATCH';
    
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
      onSubmit(finalEmail, password);
    }
  };

  const isLengthValid = password.length >= 8;
  const isUpperValid = /[A-Z]/.test(password);
  const isNumberValid = /[0-9]/.test(password);
  const isMatchValid = confirm !== '' && password === confirm;

  return (
    <form onSubmit={handleSubmit} className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="space-y-1.5">
        <label className="text-[9px] font-black text-zinc-500 uppercase tracking-[0.3em] ml-1">Email</label>
        <div className="relative group">
          <div className="absolute inset-y-0 left-4 flex items-center text-zinc-600 group-focus-within:text-blue-500 transition-colors pointer-events-none">
            <Mail size={16} />
          </div>
          <input 
            type="email" 
            placeholder="agent@bubblestock.ai"
            value={email}
            onChange={handleEmailChange}
            className={`w-full bg-[#09090b] border ${errors.email ? 'border-rose-500/50' : 'border-zinc-800/80'} focus:border-blue-500 focus:bg-black focus:ring-1 focus:ring-blue-500/20 text-zinc-100 px-12 py-3 rounded-xl outline-none transition-all placeholder:text-zinc-800 text-sm`}
            autoComplete="email"
            spellCheck="false"
          />
        </div>
        {errors.email && <p className="text-[8px] text-rose-500 font-black uppercase tracking-widest ml-1">{errors.email}</p>}
      </div>

      <div className="space-y-1.5">
        <label className="text-[9px] font-black text-zinc-500 uppercase tracking-[0.3em] ml-1">PASSWORD</label>
        <div className="relative group">
          <div className="absolute inset-y-0 left-4 flex items-center text-zinc-600 group-focus-within:text-blue-500 transition-colors pointer-events-none">
            <Lock size={16} />
          </div>
          <input 
            type={showPassword ? "text" : "password"}
            placeholder="Spaces allowed here"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={`w-full bg-[#09090b] border ${errors.password ? 'border-rose-500/50' : 'border-zinc-800/80'} focus:border-blue-500 focus:bg-black focus:ring-1 focus:ring-blue-500/20 text-zinc-100 px-12 py-3 rounded-xl outline-none transition-all placeholder:text-zinc-800 font-mono text-sm`}
            autoComplete="new-password"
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

      <div className="space-y-1.5">
        <label className="text-[9px] font-black text-zinc-500 uppercase tracking-[0.3em] ml-1">Confirm PASSWORD</label>
        <div className="relative group">
          <div className="absolute inset-y-0 left-4 flex items-center text-zinc-600 group-focus-within:text-blue-500 transition-colors pointer-events-none">
            <CheckCircle2 size={16} />
          </div>
          <input 
            type={showConfirm ? "text" : "password"}
            placeholder="Repeat key"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            className={`w-full bg-[#09090b] border ${errors.confirm ? 'border-rose-500/50' : 'border-zinc-800/80'} focus:border-blue-500 focus:bg-black focus:ring-1 focus:ring-blue-500/20 text-zinc-100 px-12 py-3 rounded-xl outline-none transition-all placeholder:text-zinc-800 font-mono text-sm`}
            autoComplete="new-password"
          />
          <button 
            type="button" 
            onClick={() => setShowConfirm(!showConfirm)}
            className="absolute inset-y-0 right-4 flex items-center text-zinc-700 hover:text-white transition-all"
          >
            {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
        {errors.confirm && <p className="text-[8px] text-rose-500 font-black uppercase tracking-widest ml-1">{errors.confirm}</p>}
      </div>

      <div className="p-4 bg-black border border-zinc-900 rounded-xl space-y-2">
         <div className="flex items-center gap-3">
            <div className={`w-1 h-1 rounded-full ${isLengthValid ? 'bg-emerald-500 shadow-[0_0_8px_#10b981]' : 'bg-zinc-800'}`}></div>
            <span className={`text-[8px] font-black uppercase tracking-widest ${isLengthValid ? 'text-zinc-300' : 'text-zinc-700'}`}>Min. 8 Characters</span>
         </div>
         <div className="flex items-center gap-3">
            <div className={`w-1 h-1 rounded-full ${isUpperValid ? 'bg-emerald-500 shadow-[0_0_8px_#10b981]' : 'bg-zinc-800'}`}></div>
            <span className={`text-[8px] font-black uppercase tracking-widest ${isUpperValid ? 'text-zinc-300' : 'text-zinc-700'}`}>Uppercase Protocol</span>
         </div>
         <div className="flex items-center gap-3">
            <div className={`w-1 h-1 rounded-full ${isNumberValid ? 'bg-emerald-500 shadow-[0_0_8px_#10b981]' : 'bg-zinc-800'}`}></div>
            <span className={`text-[8px] font-black uppercase tracking-widest ${isNumberValid ? 'text-zinc-300' : 'text-zinc-700'}`}>Numerical Handshake</span>
         </div>
      </div>

      <div className="pt-2">
        <button 
          disabled={loading}
          className="w-full h-14 bg-blue-600 hover:bg-blue-500 disabled:bg-zinc-900 disabled:text-zinc-700 text-white text-[11px] font-black uppercase tracking-[0.4em] rounded-xl transition-all shadow-xl active:scale-[0.98] flex items-center justify-center gap-3 group"
        >
          {loading ? <Loader2 size={18} className="animate-spin" /> : (
            <>
              PROCEED
              <UserPlus size={16} className="group-hover:translate-x-1 transition-transform" />
            </>
          )}
        </button>
      </div>

      <div className="text-center pt-2 space-y-3">
        <p className="text-[9px] font-black text-zinc-600 uppercase tracking-widest">
          By signing up, you agree to our <a href="#" className="text-zinc-400 hover:text-white underline">Terms</a> and <a href="#" className="text-zinc-400 hover:text-white underline">Privacy</a>.
        </p>
      </div>
    </form>
  );
};
