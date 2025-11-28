import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BottomNav } from '../components/BottomNav';
import { useTheme } from '../context/ThemeContext';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark pb-24 transition-colors duration-300">
      {/* Top Bar */}
      <div className="flex items-center justify-between p-4 pt-6">
        <div className="flex items-center gap-2">
          <div className="flex size-10 items-center justify-center rounded-full bg-primary/20 text-primary">
            <span className="material-symbols-outlined text-2xl">shield_with_heart</span>
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">FallGuard</span>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={toggleTheme}
            className="size-10 rounded-full bg-white dark:bg-component-dark border border-slate-200 dark:border-transparent flex items-center justify-center text-slate-600 dark:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors shadow-sm"
          >
            <span className="material-symbols-outlined">{theme === 'dark' ? 'light_mode' : 'dark_mode'}</span>
          </button>
          <button 
            onClick={() => navigate('/profile')}
            className="size-10 rounded-full bg-white dark:bg-component-dark border border-slate-200 dark:border-transparent flex items-center justify-center text-slate-600 dark:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors shadow-sm"
          >
            <span className="material-symbols-outlined">account_circle</span>
          </button>
        </div>
      </div>

      {/* Status Card */}
      <div className="p-4">
        <div className="flex flex-col items-center justify-center rounded-3xl bg-white dark:bg-component-dark border border-safe-green/20 p-8 text-center shadow-[0_4px_20px_rgba(0,0,0,0.05)] dark:shadow-[0_0_30px_rgba(52,199,89,0.15)] backdrop-blur-sm transition-colors duration-300">
          <div className="flex items-center justify-center rounded-full bg-safe-green/20 p-5 mb-4 shadow-[0_0_20px_rgba(52,199,89,0.3)] animate-pulse">
            <span className="material-symbols-outlined text-5xl text-safe-green filled">verified_user</span>
          </div>
          <p className="text-2xl font-bold text-safe-green tracking-tight">YOU ARE SAFE</p>
          <p className="mt-2 text-base text-slate-500 dark:text-slate-400 max-w-[200px]">System is active and monitoring for falls.</p>
        </div>
      </div>

      {/* Sensor Status Snippet */}
      <div className="px-6 py-2">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">Live Sensor Status</h3>
        <div className="flex gap-4">
          <div onClick={() => navigate('/sensors')} className="flex-1 rounded-2xl bg-white dark:bg-component-dark p-4 border border-slate-100 dark:border-white/5 active:scale-95 transition-transform cursor-pointer shadow-sm">
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1">Accelerometer</p>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-safe-green animate-pulse"></div>
              <p className="text-lg font-bold text-slate-900 dark:text-white">Active</p>
            </div>
          </div>
          <div onClick={() => navigate('/sensors')} className="flex-1 rounded-2xl bg-white dark:bg-component-dark p-4 border border-slate-100 dark:border-white/5 active:scale-95 transition-transform cursor-pointer shadow-sm">
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium mb-1">Gyroscope</p>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-safe-green animate-pulse"></div>
              <p className="text-lg font-bold text-slate-900 dark:text-white">Active</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-6 py-4">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3">Quick Actions</h3>
        <div className="grid grid-cols-2 gap-3">
          <button 
            onClick={() => navigate('/fall-detected')}
            className="flex flex-col items-center justify-center gap-2 rounded-xl bg-white dark:bg-component-dark h-24 border border-slate-100 dark:border-white/5 active:scale-95 transition-transform hover:bg-slate-50 dark:hover:bg-white/5 shadow-sm"
          >
            <div className="p-2 rounded-full bg-danger-red/20 text-danger-red">
              <span className="material-symbols-outlined text-2xl">model_training</span>
            </div>
            <p className="text-sm font-semibold text-slate-700 dark:text-white">Test Fall</p>
          </button>

          <button 
            onClick={() => navigate('/location')}
            className="flex flex-col items-center justify-center gap-2 rounded-xl bg-white dark:bg-component-dark h-24 border border-slate-100 dark:border-white/5 active:scale-95 transition-transform hover:bg-slate-50 dark:hover:bg-white/5 shadow-sm"
          >
            <div className="p-2 rounded-full bg-primary/20 text-primary">
              <span className="material-symbols-outlined text-2xl">location_on</span>
            </div>
            <p className="text-sm font-semibold text-slate-700 dark:text-white">Live Location</p>
          </button>

          <button 
            onClick={() => navigate('/profile')}
            className="flex flex-col items-center justify-center gap-2 rounded-xl bg-white dark:bg-component-dark h-24 border border-slate-100 dark:border-white/5 active:scale-95 transition-transform hover:bg-slate-50 dark:hover:bg-white/5 shadow-sm"
          >
            <div className="p-2 rounded-full bg-info-blue/20 text-info-blue">
              <span className="material-symbols-outlined text-2xl">contacts</span>
            </div>
            <p className="text-sm font-semibold text-slate-700 dark:text-white">Contacts</p>
          </button>

          <button className="flex flex-col items-center justify-center gap-2 rounded-xl bg-white dark:bg-component-dark h-24 border border-slate-100 dark:border-white/5 active:scale-95 transition-transform hover:bg-slate-50 dark:hover:bg-white/5 shadow-sm">
            <div className="p-2 rounded-full bg-safe-green/20 text-safe-green">
              <span className="material-symbols-outlined text-2xl">health_and_safety</span>
            </div>
            <p className="text-sm font-semibold text-slate-700 dark:text-white">Health Data</p>
          </button>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};