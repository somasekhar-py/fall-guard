import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LineChart, Line, YAxis, ResponsiveContainer } from 'recharts';
import { BottomNav } from '../components/BottomNav';

export const SensorActivity: React.FC = () => {
  const navigate = useNavigate();
  const [accelData, setAccelData] = useState<{ v: number }[]>([]);
  const [gyroData, setGyroData] = useState<{ v: number }[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setAccelData(prev => {
        const newData = [...prev, { v: 1 + (Math.random() * 0.4 - 0.2) }]; // Oscillate around 1.0g
        return newData.slice(-30);
      });
      setGyroData(prev => {
        const newData = [...prev, { v: Math.random() * 20 - 10 }]; // Oscillate around 0
        return newData.slice(-30);
      });
    }, 100);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-dark pb-24">
      <div className="flex items-center p-4 pb-2 justify-between text-white">
        <button onClick={() => navigate(-1)} className="flex size-12 shrink-0 items-center justify-center rounded-full hover:bg-white/10">
          <span className="material-symbols-outlined text-2xl">arrow_back_ios_new</span>
        </button>
        <h2 className="text-lg font-bold flex-1 text-center">Sensor Activity</h2>
        <div className="size-12 flex items-center justify-center">
            <span className="material-symbols-outlined">settings</span>
        </div>
      </div>

      <div className="px-4 py-2">
        <div className="flex items-center gap-4 bg-component-dark px-4 min-h-14 rounded-2xl border border-white/5">
          <div className="flex items-center justify-center rounded-full bg-safe-green shrink-0 size-6 animate-pulse">
            <span className="material-symbols-outlined text-sm text-black">sensors</span>
          </div>
          <p className="text-white text-base flex-1 truncate">AI Detecting in Real Time…</p>
        </div>
      </div>

      <div className="flex flex-col gap-4 p-4">
        {/* Accelerometer */}
        <div className="flex flex-col gap-2 rounded-2xl bg-component-dark p-5 shadow-glow-blue border border-white/5">
          <div className="flex justify-between items-start">
             <div>
                <p className="text-slate-400 text-sm font-medium">Accelerometer</p>
                <p className="text-white text-3xl font-bold mt-1">1.2g</p>
             </div>
             <div className="text-right">
                <span className="text-xs text-slate-500 uppercase font-bold tracking-wider">Live</span>
                <p className="text-safe-green text-sm font-medium">+0.1g</p>
             </div>
          </div>
          
          <div className="h-40 w-full mt-4 relative">
             {/* Threshold line */}
             <div className="absolute top-[20%] left-0 right-0 border-t border-dashed border-danger-red/50 z-10 flex justify-end">
                <span className="text-[10px] text-danger-red font-bold bg-component-dark px-1 -mt-2">THRESHOLD</span>
             </div>
             <ResponsiveContainer width="100%" height="100%">
               <LineChart data={accelData}>
                 <YAxis domain={[0, 2]} hide />
                 <Line type="monotone" dataKey="v" stroke="#00BFFF" strokeWidth={3} dot={false} isAnimationActive={false} />
               </LineChart>
             </ResponsiveContainer>
          </div>
        </div>

        {/* Gyroscope */}
        <div className="flex flex-col gap-2 rounded-2xl bg-component-dark p-5 shadow-glow-green border border-white/5">
          <div className="flex justify-between items-start">
             <div>
                <p className="text-slate-400 text-sm font-medium">Gyroscope</p>
                <p className="text-white text-3xl font-bold mt-1">150°/s</p>
             </div>
             <div className="text-right">
                <span className="text-xs text-slate-500 uppercase font-bold tracking-wider">Live</span>
                <p className="text-danger-red text-sm font-medium">-5°/s</p>
             </div>
          </div>
          
          <div className="h-40 w-full mt-4 relative">
             <ResponsiveContainer width="100%" height="100%">
               <LineChart data={gyroData}>
                 <YAxis domain={[-50, 50]} hide />
                 <Line type="monotone" dataKey="v" stroke="#34C759" strokeWidth={3} dot={false} isAnimationActive={false} />
               </LineChart>
             </ResponsiveContainer>
          </div>
        </div>
      </div>
      
      <div className="px-6 py-4 text-center">
        <p className="text-slate-500 text-sm">Vibration Feedback: <span className="text-white font-medium">On</span></p>
      </div>

      <BottomNav />
    </div>
  );
};