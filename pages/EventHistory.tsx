import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HistoryEvent } from '../types';
import { BottomNav } from '../components/BottomNav';

const MOCK_EVENTS: HistoryEvent[] = [
  { id: '1', type: 'ALERT', title: 'Emergency Alert Sent', severity: 'High', location: 'Living Room', timestamp: '3:45 PM', icon: 'warning' },
  { id: '2', type: 'CANCEL', title: 'Alert Canceled', severity: 'Low', location: 'Kitchen', timestamp: 'Yesterday', icon: 'check_circle' },
  { id: '3', type: 'FALL', title: 'Fall Detected', severity: 'Medium', location: 'Bedroom', timestamp: 'Oct 26', icon: 'info' },
  { id: '4', type: 'FALL', title: 'Fall Detected', severity: 'Medium', location: 'Bathroom', timestamp: 'Oct 25', icon: 'info' },
  { id: '5', type: 'SYSTEM', title: 'System Check', severity: 'Info', location: '-', timestamp: 'Oct 22', icon: 'settings_backup_restore' },
];

export const EventHistory: React.FC = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<'ALL' | 'FALL' | 'ALERT'>('ALL');

  const getGlowClass = (severity: string) => {
    switch (severity) {
      case 'High': return 'shadow-glow-red border-danger-red/30';
      case 'Medium': return 'shadow-glow-blue border-info-blue/30';
      case 'Low': return 'shadow-glow-green border-safe-green/30';
      default: return 'border-white/10';
    }
  };

  const getColorClass = (severity: string) => {
    switch (severity) {
      case 'High': return 'text-danger-red bg-danger-red/20';
      case 'Medium': return 'text-info-blue bg-info-blue/20';
      case 'Low': return 'text-safe-green bg-safe-green/20';
      default: return 'text-slate-400 bg-slate-700/50';
    }
  };

  const filteredEvents = MOCK_EVENTS.filter(event => {
    if (filter === 'ALL') return true;
    if (filter === 'FALL') return event.type === 'FALL';
    if (filter === 'ALERT') return event.type === 'ALERT';
    return true;
  });

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-dark pb-24">
       <div className="sticky top-0 z-20 flex flex-col bg-background-dark/95 backdrop-blur-md border-b border-white/5 pt-4">
            <div className="flex items-center px-4 pb-4">
                 <button onClick={() => navigate(-1)} className="flex size-10 items-center justify-start text-white">
                     <span className="material-symbols-outlined">arrow_back_ios_new</span>
                 </button>
                 <h1 className="flex-1 text-center text-xl font-bold text-white">Event History</h1>
                 <div className="size-10"></div>
            </div>
            
            <div className="flex gap-3 overflow-x-auto px-4 pb-4 no-scrollbar">
                <button 
                  onClick={() => setFilter('ALL')}
                  className={`flex h-9 shrink-0 items-center justify-center rounded-full px-5 text-sm transition-all ${filter === 'ALL' ? 'bg-primary font-bold text-white shadow-glow' : 'bg-component-dark font-medium text-slate-300 border border-white/10 hover:bg-white/5'}`}
                >
                  All Events
                </button>
                <button 
                  onClick={() => setFilter('FALL')}
                  className={`flex h-9 shrink-0 items-center justify-center rounded-full px-5 text-sm transition-all ${filter === 'FALL' ? 'bg-primary font-bold text-white shadow-glow' : 'bg-component-dark font-medium text-slate-300 border border-white/10 hover:bg-white/5'}`}
                >
                  Falls Only
                </button>
                <button 
                  onClick={() => setFilter('ALERT')}
                  className={`flex h-9 shrink-0 items-center justify-center rounded-full px-5 text-sm transition-all ${filter === 'ALERT' ? 'bg-primary font-bold text-white shadow-glow' : 'bg-component-dark font-medium text-slate-300 border border-white/10 hover:bg-white/5'}`}
                >
                  Alerts Only
                </button>
            </div>
       </div>

       <div className="flex flex-col gap-4 px-4 py-6">
            {filteredEvents.length > 0 ? (
              filteredEvents.map((event) => (
                  <div key={event.id} className={`flex items-start gap-4 rounded-2xl bg-component-dark p-4 border transition-all hover:scale-[1.01] ${getGlowClass(event.severity)}`}>
                      <div className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${getColorClass(event.severity)}`}>
                          <span className="material-symbols-outlined text-2xl filled">{event.icon}</span>
                      </div>
                      <div className="flex flex-1 flex-col gap-1">
                          <p className="text-lg font-bold text-white leading-tight">{event.title}</p>
                          <div className="flex items-center gap-2">
                              <span className={`text-xs px-2 py-0.5 rounded-md font-bold uppercase tracking-wider ${getColorClass(event.severity)} bg-opacity-10`}>{event.severity}</span>
                              <span className="text-sm text-slate-500">• {event.location}</span>
                          </div>
                      </div>
                      <p className="text-sm font-medium text-slate-500 pt-1">{event.timestamp}</p>
                  </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-slate-500">
                <span className="material-symbols-outlined text-4xl mb-2">history_toggle_off</span>
                <p>No events found for this filter.</p>
              </div>
            )}
       </div>

       <BottomNav />
    </div>
  );
};