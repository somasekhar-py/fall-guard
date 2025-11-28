import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export const FallDetected: React.FC = () => {
  const navigate = useNavigate();
  const [count, setCount] = useState(30);

  useEffect(() => {
    if (count === 0) {
      // Pass state to indicate that an automatic call should be initiated
      navigate('/alert-sent', { state: { autoCall: true } });
    }
    const timer = setInterval(() => {
      setCount((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [count, navigate]);

  // Calculate svg circle offset
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (count / 30) * circumference;

  return (
    <div className="relative flex h-screen w-full flex-col bg-background-dark overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
            <div className="absolute top-0 left-0 w-full h-full bg-danger-red/10 animate-pulse-fast"></div>
            <div className="absolute -top-1/4 -left-1/4 h-1/2 w-1/2 rounded-full bg-danger-red blur-[150px] opacity-30 animate-pulse"></div>
            <div className="absolute -bottom-1/4 -right-1/4 h-1/2 w-1/2 rounded-full bg-primary blur-[150px] opacity-30 animate-pulse delay-700"></div>
        </div>

        <div className="relative z-10 flex h-full flex-col items-center justify-between px-6 py-12 text-center text-white">
            <div className="flex flex-col items-center mt-10">
                <div className="animate-vibrate mb-6 bg-danger-red/20 p-6 rounded-full border border-danger-red/50 shadow-glow-red">
                    <span className="material-symbols-outlined text-5xl text-danger-red">vibration</span>
                </div>
                <h1 className="text-3xl font-bold tracking-tight text-white">Possible Fall Detected</h1>
                <p className="mt-2 text-xl font-medium text-slate-300">Are you OK?</p>
            </div>

            {/* Countdown */}
            <div className="relative flex h-72 w-72 items-center justify-center">
                <svg className="absolute inset-0 h-full w-full -rotate-90 transform" viewBox="0 0 100 100">
                    <circle 
                        className="text-white/10" 
                        stroke="currentColor" 
                        fill="transparent" 
                        strokeWidth="6" 
                        cx="50" cy="50" r={radius} 
                    />
                    <circle 
                        className="text-danger-red transition-all duration-1000 ease-linear" 
                        stroke="currentColor" 
                        fill="transparent" 
                        strokeWidth="6" 
                        strokeLinecap="round"
                        strokeDasharray={circumference} 
                        strokeDashoffset={offset}
                        cx="50" cy="50" r={radius} 
                    />
                </svg>
                <div className="flex flex-col items-center justify-center">
                    <span className="text-8xl font-extrabold text-white tabular-nums">{count}</span>
                    <span className="text-lg font-medium text-slate-400">seconds</span>
                </div>
            </div>

            {/* Buttons */}
            <div className="w-full max-w-sm space-y-4 mb-8">
                <button 
                    onClick={() => navigate('/dashboard')}
                    className="w-full h-16 rounded-2xl bg-safe-green text-white text-xl font-bold shadow-glow-green hover:bg-green-600 transition-colors flex items-center justify-center gap-2"
                >
                    <span className="material-symbols-outlined text-3xl">check_circle</span>
                    I'm OK
                </button>
                <p className="mt-6 text-xs text-slate-500">If no response is received, emergency contacts will be notified automatically.</p>
            </div>
        </div>
    </div>
  );
};