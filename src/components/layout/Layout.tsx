import { PrayerLayerPanel } from './PrayerLayerPanel';
import { LocationSearch } from './LocationSearch';
import { TimelineControls } from './TimelineControls';
import { PrayerLegend } from './PrayerLegend';
import { LocationPrayerCard } from './LocationPrayerCard';
import { Activity } from 'lucide-react';
import { useAzanStore } from '@/store/useAzanStore';
import React from 'react';

export function Layout({ children }: { children: React.ReactNode }) {
  const { isLiveMode } = useAzanStore();

  return (
    <div className="h-screen w-full overflow-hidden bg-black text-foreground relative flex flex-col font-sans">
      {/* Top Navbar */}
      <header className="h-14 border-b border-white/10 bg-black/50 backdrop-blur-md flex items-center justify-between px-6 z-20 pointer-events-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
            <Activity className="text-primary" size={18} />
          </div>
          <h1 className="text-xl font-bold tracking-tight">Azan Wave Tracker</h1>
        </div>

        <div className="flex items-center gap-4">
          {isLiveMode && (
            <span className="flex items-center gap-2 text-xs font-medium text-green-400 bg-green-400/10 px-2 py-1 rounded-full">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Live Tracking
            </span>
          )}
        </div>
      </header>

      {/* Main Content Area */}
      <div className="flex-1 relative flex">
        {/* 3D Globe Background */}
        <div className="absolute inset-0 z-0">
          {children}
        </div>

        {/* Left Sidebar */}
        <aside className="w-80 h-full p-4 flex flex-col gap-4 z-10 pointer-events-none overflow-y-auto hidden md:flex">
          <div className="pointer-events-auto space-y-4">
            <div className="glass-panel p-4 space-y-4">
              <div>
                <h2 className="text-lg font-semibold">Real-Time Tracker</h2>
                <p className="text-xs text-muted-foreground">Live Wave Pattern &bull; Day/Night View</p>
              </div>
              <LocationSearch />
            </div>

            <PrayerLayerPanel />
            <LocationPrayerCard />
          </div>
        </aside>

        {/* Right Panel */}
        <aside className="absolute right-4 top-4 w-64 z-10 pointer-events-none hidden lg:block">
          <div className="pointer-events-auto">
            <PrayerLegend />
          </div>
        </aside>

        {/* Bottom Timeline */}
        <div className="absolute bottom-4 left-4 right-4 z-10 pointer-events-none">
          <div className="pointer-events-auto max-w-5xl mx-auto">
            <TimelineControls />
          </div>
        </div>
      </div>
    </div>
  );
}
