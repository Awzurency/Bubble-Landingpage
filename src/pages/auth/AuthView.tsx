
import React from 'react';
import { Shield, ArrowLeft, Terminal, Cpu, Globe } from 'lucide-react';
import { LoginForm } from './LoginForm';
import { SignUpForm } from './SignUpForm';
import { ForgotPasswordForm } from './ForgotPasswordForm';

interface Props {
  step: 'login' | 'signup' | 'forgot-password';
  setStep: (step: 'login' | 'signup' | 'forgot-password') => void;
  onLogin: (email: string, pass: string, rememberMe: boolean) => void;
  onSignup: (email: string, pass: string) => void;
  onForgotPassword: (email: string) => void;
  loading: boolean;
  error: string | null;
}

export const AuthView: React.FC<Props> = ({ 
  step, setStep, onLogin, onSignup, onForgotPassword, loading, error 
}) => {
  return (
    <div className="min-h-screen bg-[#040405] flex items-center justify-center p-4 sm:p-6 relative overflow-hidden selection:bg-blue-500/30">
      
      {/* ATMOSPHERIC DEPTH LAYERS */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
         <div className="absolute top-[-20%] left-[-10%] w-[70%] h-[70%] bg-blue-600/10 blur-[160px] rounded-full animate-pulse"></div>
         <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-indigo-900/10 blur-[160px] rounded-full"></div>
         <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay"></div>
         <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.02) 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
      </div>

      <div className="w-full max-w-[440px] relative z-10 animate-in fade-in zoom-in-95 duration-1000">
        
        {/* IDENTITY HEADER */}
        <div className="flex flex-col items-center mb-10">
          <div className="relative group">
            <div className="absolute -inset-4 bg-blue-600/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-700 rounded-[24px] flex items-center justify-center text-white shadow-[0_20px_50px_rgba(37,99,235,0.3)] border border-blue-400/30 relative overflow-hidden">
              <Shield size={38} className="fill-blue-400/20 relative z-10 animate-pulse" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
          </div>
          <div className="mt-6 text-center">
            <h1 className="text-3xl font-black tracking-[-0.05em] text-white leading-tight">BUBBLE<span className="text-blue-500">STOCK</span></h1>
            <div className="flex items-center gap-2 mt-2">
              <div className="h-[1px] w-4 bg-zinc-800"></div>
              <p className="text-[10px] font-black text-zinc-500 tracking-[0.4em] uppercase">Security Protocol v4.0</p>
              <div className="h-[1px] w-4 bg-zinc-800"></div>
            </div>
          </div>
        </div>

        {/* CORE INTERFACE CARD */}
        <div className="bg-[#0c0c0e]/80 border border-zinc-800/50 rounded-[32px] p-8 sm:p-10 shadow-[0_30px_100px_rgba(0,0,0,0.6)] backdrop-blur-3xl relative overflow-hidden group">
          <div className="absolute inset-0 border border-white/[0.03] rounded-[32px] pointer-events-none"></div>
          
          {step !== 'login' && (
            <button 
              onClick={() => setStep('login')}
              className="flex items-center gap-2 text-zinc-500 hover:text-white transition-all text-[10px] font-black uppercase tracking-widest mb-8 group/back"
            >
              <ArrowLeft size={14} className="group-hover/back:-translate-x-1 transition-transform" /> 
              Return to Login
            </button>
          )}

          {error && (
            <div className="mb-8 p-4 bg-rose-500/5 border border-rose-500/20 rounded-2xl animate-in shake duration-500">
               <p className="text-rose-500 text-[11px] font-bold uppercase tracking-tight text-center leading-relaxed">
                 {error}
               </p>
            </div>
          )}

          <div className="relative">
            {step === 'login' && (
              <LoginForm 
                onSubmit={onLogin} 
                onToggle={() => setStep('signup')} 
                onForgot={() => setStep('forgot-password')} 
                loading={loading} 
              />
            )}

            {step === 'signup' && (
              <SignUpForm 
                onSubmit={onSignup} 
                loading={loading} 
              />
            )}

            {step === 'forgot-password' && (
              <ForgotPasswordForm 
                onSubmit={onForgotPassword} 
                loading={loading} 
              />
            )}
          </div>
        </div>

        {/* TACTICAL FOOTER */}
        <div className="mt-10 px-4">
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="flex flex-col items-center gap-2">
               <Terminal size={14} className="text-zinc-700" />
               <span className="text-[8px] font-black text-zinc-800 uppercase tracking-widest">Encrypted</span>
            </div>
            <div className="flex flex-col items-center gap-2">
               <Cpu size={14} className="text-zinc-700" />
               <span className="text-[8px] font-black text-zinc-800 uppercase tracking-widest">Verified</span>
            </div>
            <div className="flex flex-col items-center gap-2">
               <Globe size={14} className="text-zinc-700" />
               <span className="text-[8px] font-black text-zinc-800 uppercase tracking-widest">Global</span>
            </div>
          </div>
          <p className="text-[9px] text-zinc-600 font-bold uppercase tracking-[0.15em] text-center leading-relaxed opacity-60">
            Authorized Personnel Only. Bubble Stock systems monitor all cryptographic handshake attempts within this perimeter.
          </p>
        </div>
      </div>
    </div>
  );
};