import React from 'react';
import { useNavigate } from 'react-router-dom';

export const SignUp: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark overflow-x-hidden transition-colors duration-300">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
         <div className="absolute -top-[10%] -right-[10%] h-[60%] w-[60%] rounded-full bg-primary/20 dark:bg-primary/20 blur-[120px] animate-pulse"></div>
         <div className="absolute -bottom-[10%] -left-[10%] h-[60%] w-[60%] rounded-full bg-safe-green/15 dark:bg-safe-green/15 blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* App Bar */}
      <div className="flex items-center p-4 pb-2 justify-between relative z-10">
        <button onClick={() => navigate(-1)} className="flex size-12 shrink-0 items-center justify-center rounded-full hover:bg-slate-100 dark:hover:bg-white/10 text-slate-900 dark:text-white transition-colors">
          <span className="material-symbols-outlined text-3xl">arrow_back_ios_new</span>
        </button>
      </div>

      <div className="flex-grow flex flex-col px-6 max-w-lg mx-auto w-full relative z-10 animate-fade-in-up">
        <h1 className="text-slate-900 dark:text-white tracking-tight text-[32px] font-bold leading-tight pt-2 pb-8">Create Account</h1>

        <div className="space-y-5">
          <div className="space-y-2">
            <label className="text-slate-700 dark:text-white text-base font-medium">Full Name</label>
            <input className="w-full bg-white dark:bg-component-dark border border-slate-200 dark:border-transparent rounded-xl text-slate-900 dark:text-white h-14 px-4 focus:border-primary focus:ring-2 focus:ring-primary/50 placeholder:text-slate-400 dark:placeholder:text-text-secondary shadow-sm transition-all" placeholder="Enter your full name" />
          </div>

          <div className="space-y-2">
            <label className="text-slate-700 dark:text-white text-base font-medium">Email Address</label>
            <input className="w-full bg-white dark:bg-component-dark border border-slate-200 dark:border-transparent rounded-xl text-slate-900 dark:text-white h-14 px-4 focus:border-primary focus:ring-2 focus:ring-primary/50 placeholder:text-slate-400 dark:placeholder:text-text-secondary shadow-sm transition-all" placeholder="Enter your email address" type="email" />
          </div>

          <div className="space-y-2">
            <label className="text-slate-700 dark:text-white text-base font-medium">Password</label>
            <div className="relative">
              <input className="w-full bg-white dark:bg-component-dark border border-slate-200 dark:border-transparent rounded-xl text-slate-900 dark:text-white h-14 pl-4 pr-12 focus:border-primary focus:ring-2 focus:ring-primary/50 placeholder:text-slate-400 dark:placeholder:text-text-secondary shadow-sm transition-all" placeholder="Enter your password" type="password" />
              <button className="absolute right-0 top-0 h-full w-12 flex items-center justify-center text-slate-400 dark:text-text-secondary hover:text-primary transition-colors">
                <span className="material-symbols-outlined">visibility_off</span>
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-slate-700 dark:text-white text-base font-medium">Confirm Password</label>
            <div className="relative">
              <input className="w-full bg-white dark:bg-component-dark border border-slate-200 dark:border-transparent rounded-xl text-slate-900 dark:text-white h-14 pl-4 pr-12 focus:border-primary focus:ring-2 focus:ring-primary/50 placeholder:text-slate-400 dark:placeholder:text-text-secondary shadow-sm transition-all" placeholder="Confirm your password" type="password" />
              <button className="absolute right-0 top-0 h-full w-12 flex items-center justify-center text-slate-400 dark:text-text-secondary hover:text-primary transition-colors">
                <span className="material-symbols-outlined">visibility_off</span>
              </button>
            </div>
          </div>
        </div>

        <div className="flex-grow"></div>

        <div className="w-full pt-12 pb-4">
          <button onClick={() => navigate('/dashboard')} className="flex h-14 w-full items-center justify-center rounded-xl bg-primary text-lg font-bold text-white shadow-glow transition-transform active:scale-95 hover:bg-blue-600">
            Sign Up
          </button>
        </div>

        <div className="w-full pb-8 pt-2 text-center">
          <p className="text-slate-500 dark:text-text-secondary">Already have an account? <button onClick={() => navigate('/login')} className="font-bold text-slate-900 dark:text-white hover:text-primary transition-colors">Log In</button></p>
        </div>
      </div>
    </div>
  );
};