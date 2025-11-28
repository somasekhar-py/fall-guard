import React from 'react';
import { useNavigate } from 'react-router-dom';

export const Landing: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-dark overflow-hidden font-display">
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
         <div className="absolute top-[-10%] left-[-10%] w-[70%] h-[70%] rounded-full bg-primary/20 blur-[120px] animate-pulse-fast"></div>
         <div className="absolute bottom-[-10%] right-[-10%] w-[70%] h-[70%] rounded-full bg-danger-red/10 blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-between h-full min-h-screen px-6 py-12">
        {/* Spacer */}
        <div className="flex-1"></div>

        {/* Hero Content */}
        <div className="flex flex-col items-center text-center animate-fade-in-up">
          <div className="relative mb-8 group">
            <div className="absolute inset-0 bg-primary/30 rounded-full blur-2xl group-hover:bg-primary/50 transition-all duration-700 animate-pulse"></div>
            <div className="relative flex items-center justify-center size-32 rounded-3xl bg-gradient-to-br from-component-dark to-background-dark border border-white/10 shadow-2xl shadow-primary/20">
              <span className="material-symbols-outlined text-[5rem] text-primary drop-shadow-[0_0_15px_rgba(19,127,236,0.5)]">shield_with_heart</span>
            </div>
            
            {/* Decorative orbit ring */}
            <div className="absolute inset-[-12px] border border-white/5 rounded-[2rem] animate-spin" style={{ animationDuration: '10s' }}></div>
          </div>
          
          <h1 className="text-5xl font-bold text-white tracking-tight mb-4 drop-shadow-lg">
            FallGuard
          </h1>
          <p className="text-lg text-slate-400 max-w-[280px] leading-relaxed">
            Advanced fall detection & emergency response for your peace of mind.
          </p>
        </div>

        {/* Spacer */}
        <div className="flex-1"></div>

        {/* Actions */}
        <div className="w-full max-w-sm space-y-4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <button 
            onClick={() => navigate('/signup')}
            className="w-full h-16 rounded-2xl bg-primary text-white text-lg font-bold shadow-glow hover:bg-blue-600 active:scale-95 transition-all flex items-center justify-center gap-2 group"
          >
            Get Started
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </button>
          
          <button 
            onClick={() => navigate('/login')}
            className="w-full h-16 rounded-2xl bg-component-dark border border-white/10 text-white text-lg font-bold hover:bg-white/5 active:scale-95 transition-all"
          >
            I have an account
          </button>
          
          <p className="text-xs text-center text-slate-500 mt-6 pt-4">
            By continuing, you agree to our Terms of Service & Privacy Policy.
          </p>
        </div>
      </div>
    </div>
  );
};