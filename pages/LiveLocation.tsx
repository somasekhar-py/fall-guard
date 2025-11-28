import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

// Declare Leaflet globally as it is loaded via script tag
declare const L: any;

export const LiveLocation: React.FC = () => {
  const navigate = useNavigate();
  const { theme } = useTheme();
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const tileLayerRef = useRef<any>(null);

  useEffect(() => {
    if (mapContainerRef.current && !mapInstanceRef.current && typeof L !== 'undefined') {
      const map = L.map(mapContainerRef.current, {
        zoomControl: false,
        attributionControl: false
      }).setView([37.7749, -122.4194], 15); // San Francisco coordinates

      // Initial tile layer (will be updated by theme effect)
      tileLayerRef.current = L.tileLayer('', {
        attribution: '&copy; OpenStreetMap &copy; CARTO',
        subdomains: 'abcd',
        maxZoom: 20
      }).addTo(map);

      // Create a custom pulsing marker
      const pulsingIcon = L.divIcon({
        className: 'custom-pin',
        html: `
          <div class="relative flex items-center justify-center size-20 transform -translate-x-1/2 -translate-y-1/2">
             <div class="absolute inset-0 rounded-full bg-primary/20 animate-pulse"></div>
             <div class="absolute inset-0 m-auto size-4 rounded-full bg-primary border-2 border-white shadow-glow"></div>
          </div>
        `,
        iconSize: [0, 0], // Handled by CSS
        iconAnchor: [0, 0] 
      });

      L.marker([37.7749, -122.4194], { icon: pulsingIcon }).addTo(map);

      mapInstanceRef.current = map;
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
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
    <div className="relative flex h-screen w-full flex-col overflow-hidden bg-background-light dark:bg-background-dark transition-colors duration-300">
        {/* Map Container */}
        <div 
            ref={mapContainerRef}
            className="absolute inset-0 z-0"
            style={{ width: '100%', height: '100%' }}
        />

        {/* UI Overlay */}
        <div className="relative z-20 flex h-full flex-col justify-between pointer-events-none">
            <div className="flex items-center p-4 pt-6 justify-between pointer-events-auto">
                <button onClick={() => navigate(-1)} className="flex size-12 items-center justify-center rounded-full bg-white/80 dark:bg-black/40 backdrop-blur-md text-slate-900 dark:text-white hover:bg-white dark:hover:bg-black/60 transition-colors shadow-sm">
                     <span className="material-symbols-outlined">arrow_back_ios_new</span>
                </button>
                <h2 className="text-slate-900 dark:text-white text-lg font-bold bg-white/80 dark:bg-black/40 px-4 py-2 rounded-full backdrop-blur-md shadow-sm">Live Location</h2>
                <div className="flex size-12 items-center justify-center rounded-full bg-white/80 dark:bg-black/40 backdrop-blur-md shadow-sm">
                     <div className="size-3 rounded-full bg-safe-green shadow-[0_0_8px_rgba(52,199,89,1)]"></div>
                </div>
            </div>

            <div className="flex flex-col gap-4 p-4 pb-12 pointer-events-auto">
                <div className="bg-white/90 dark:bg-black/60 backdrop-blur-xl border border-slate-200 dark:border-white/10 rounded-2xl p-5 shadow-lg">
                    <p className="text-slate-900 dark:text-white text-xl font-bold">Current Address</p>
                    <p className="text-slate-500 dark:text-slate-300 text-base mt-1">123 Innovation Dr, Tech City, CA 94025</p>
                    <div className="flex items-center gap-2 mt-3 text-sm text-primary">
                        <span className="material-symbols-outlined text-sm">my_location</span>
                        Updated 2s ago
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                    <button className="col-span-1 flex flex-col items-center justify-center h-20 rounded-2xl bg-primary text-white shadow-glow active:scale-95 transition-transform">
                        <span className="material-symbols-outlined text-3xl mb-1">share_location</span>
                        <span className="text-xs font-bold">Share</span>
                    </button>
                    <button onClick={() => navigate('/alert-sent')} className="col-span-2 flex flex-row items-center justify-center gap-3 h-20 rounded-2xl bg-danger-red text-white shadow-glow-red active:scale-95 transition-transform">
                        <span className="material-symbols-outlined text-4xl">sos</span>
                        <span className="text-lg font-bold">Emergency Alert</span>
                    </button>
                </div>
            </div>
        </div>
    </div>
  );
};