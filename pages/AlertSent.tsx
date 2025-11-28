import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

declare const L: any;

export const AlertSent: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { theme } = useTheme();
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<any>(null);
  const tileLayerRef = useRef<any>(null);
  const [statusMessage, setStatusMessage] = useState('Your emergency contacts and location have been shared.');

  useEffect(() => {
    // Check if we arrived here via automatic timeout which requested a call
    const state = location.state as { autoCall?: boolean } | null;
    
    if (state?.autoCall) {
        setStatusMessage('Dialing Primary Emergency Contact...');
        
        // Small delay to ensure the user sees the alert screen first
        const timer = setTimeout(() => {
            window.location.href = 'tel:+15559876543'; // Mock primary emergency contact
        }, 1500);
        return () => clearTimeout(timer);
    }
  }, [location]);

  useEffect(() => {
    if (mapRef.current && !mapInstance.current && typeof L !== 'undefined') {
      const map = L.map(mapRef.current, {
        zoomControl: true,
        attributionControl: false,
        dragging: true,
        scrollWheelZoom: true,
        doubleClickZoom: true,
        boxZoom: true,
        keyboard: true
      }).setView([37.7749, -122.4194], 14);

      // Initial tile layer
      tileLayerRef.current = L.tileLayer('', {
        maxZoom: 20
      }).addTo(map);

      const pulsingIcon = L.divIcon({
        className: 'custom-pin-mini',
        html: `
            <div class="relative flex items-center justify-center size-8 transform -translate-x-1/2 -translate-y-1/2">
                <div class="absolute inset-0 rounded-full bg-primary/40 animate-pulse"></div>
                <div class="absolute inset-2 rounded-full bg-primary border-2 border-white"></div>
            </div>
        `,
        iconSize: [0, 0]
      });

      L.marker([37.7749, -122.4194], { icon: pulsingIcon }).addTo(map);
      mapInstance.current = map;
    }
  }, []);

  // Update tiles when theme changes
  useEffect(() => {
    if (tileLayerRef.current) {
        const url = theme === 'dark' 
            ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
            : 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png';
        tileLayerRef.current.setUrl(url);
    }
  }, [theme]);

  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark text-slate-900 dark:text-white transition-colors duration-300">
      <main className="flex-grow px-4 pt-16 pb-8 flex flex-col items-center">
        <div className="mb-6 bg-danger-red/20 p-6 rounded-full border border-danger-red/30 shadow-glow-red animate-pulse">
             <span className="material-symbols-outlined text-6xl text-danger-red">notifications_active</span>
        </div>
        
        <h1 className="text-4xl font-bold leading-tight text-center mb-2">Alert Sent</h1>
        <p className="text-slate-500 dark:text-slate-400 text-center max-w-xs text-lg transition-all duration-500 ease-in-out">
            {statusMessage}
        </p>
        
        {/* Map Container */}
        <div className="w-full max-w-md my-8 relative rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-2xl h-48 bg-white dark:bg-component-dark">
           <div ref={mapRef} className="w-full h-full opacity-90 dark:opacity-80" />
        </div>

        {/* Timeline */}
        <div className="w-full max-w-md bg-white dark:bg-component-dark p-6 rounded-3xl border border-slate-200 dark:border-white/5 shadow-sm">
          <h3 className="text-lg font-bold mb-6">Timeline</h3>
          <div className="grid grid-cols-[24px_1fr] gap-x-4">
             {/* Step 1 */}
             <div className="flex flex-col items-center">
                <div className="w-2.5 h-2.5 rounded-full bg-primary"></div>
                <div className="w-0.5 bg-slate-200 dark:bg-slate-700 h-full my-1"></div>
             </div>
             <div className="pb-6">
                <p className="text-slate-900 dark:text-white font-medium">Fall Detected</p>
                <p className="text-slate-500 text-sm">10:31:02 AM</p>
             </div>

             {/* Step 2 */}
             <div className="flex flex-col items-center">
                <div className="w-2.5 h-2.5 rounded-full bg-primary"></div>
                <div className="w-0.5 bg-slate-200 dark:bg-slate-700 h-full my-1"></div>
             </div>
             <div className="pb-6">
                <p className="text-slate-900 dark:text-white font-medium">Countdown Started</p>
                <p className="text-slate-500 text-sm">10:31:05 AM</p>
             </div>

             {/* Step 3 */}
             <div className="flex flex-col items-center">
                <div className="w-2.5 h-2.5 rounded-full bg-danger-red shadow-[0_0_10px_red]"></div>
             </div>
             <div>
                <p className="text-slate-900 dark:text-white font-medium">Alert Sent to Contacts</p>
                <p className="text-slate-500 text-sm">10:31:36 AM</p>
             </div>
          </div>
        </div>
      </main>

      <div className="sticky bottom-0 w-full bg-white/90 dark:bg-background-dark/90 backdrop-blur-lg p-6 border-t border-slate-200 dark:border-white/5">
         <div className="max-w-md mx-auto space-y-3">
             <button onClick={() => navigate('/dashboard')} className="w-full h-14 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white rounded-xl text-lg font-bold hover:bg-slate-200 dark:hover:bg-white/20 transition-colors">
                 Cancel Alert & I'm OK
             </button>
             <button className="w-full h-14 bg-transparent border-2 border-primary text-primary rounded-xl text-lg font-bold hover:bg-primary/10 transition-colors">
                 Call Emergency Services
             </button>
         </div>
      </div>
    </div>
  );
};