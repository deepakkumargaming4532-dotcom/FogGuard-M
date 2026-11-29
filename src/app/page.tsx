'use client';

// FogGuard-M Main Application Entry Point
// Streamlined industrial mining safety dashboard.
// Reduced redundant titles and excess labels to fit cleanly on screen without unnecessary scrolling.

import React, { useState, useEffect, useRef } from 'react';
import { MineProvider, useMine } from '../context/MineContext';
import { Header } from '../components/Header';
import { MineMap } from '../components/MineMap';
import { FogMonitoring } from '../components/FogMonitoring';
import { VehicleSafetyStats } from '../components/VehicleSafetyStats';
import { SafetyAlerts } from '../components/SafetyAlerts';
import { SystemStatus } from '../components/SystemStatus';
import { DumperDashboard } from '../components/DumperDashboard';

function DashboardContent() {
  const [activeTab, setActiveTab] = useState<'control' | 'dumper'>('control');
  const { nearestPair, audioMuted } = useMine();
  const lastBeepTime = useRef<number>(0);

  // Synthesized Web Audio API buzzer for critical proximity breaches (< 18m)
  useEffect(() => {
    if (audioMuted) return;
    if (!nearestPair || nearestPair.distance >= 18) return;

    const now = Date.now();
    if (now - lastBeepTime.current > 1500) {
      lastBeepTime.current = now;
      try {
        const AudioContextClass =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (AudioContextClass) {
          const ctx = new AudioContextClass();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(880, ctx.currentTime);
          gain.gain.setValueAtTime(0.08, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.35);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start();
          osc.stop(ctx.currentTime + 0.35);
        }
      } catch {
        // Audio policy
      }
    }
  }, [nearestPair, audioMuted]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      {/* 1. Global Header with Project Branding & Dashboard Navigation Switcher */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* 2. Main Dashboard Container */}
      <main className="flex-1 p-3 sm:p-4 max-w-[1720px] w-full mx-auto space-y-3">
        {activeTab === 'control' ? (
          // ========================================================
          // DASHBOARD 1: MINE SAFETY CONTROL CENTER (5 SECTIONS ONLY)
          // 1. Mine Map (Simple 2D map with clear color-coded dumper icons)
          // 2. Fog Monitoring (Visibility, fog level, 3 simulation buttons)
          // 3. Vehicle Safety (Active, Safe, At Risk, Nearest distance)
          // 4. Safety Alerts (Active warning cards with IDs)
          // 5. System Status (GPS, sensors, V2V indicators)
          // ========================================================
          <div className="space-y-3">
            {/* Section 3: Vehicle Safety Stats Strip */}
            <VehicleSafetyStats />

            {/* Split layout: Section 1 Mine Map (Left 8 cols) + Right Panels (4 cols) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-start">
              {/* Section 1: 2D Mine Map */}
              <div className="lg:col-span-8">
                <MineMap onSelectDumper={() => setActiveTab('dumper')} />
              </div>

              {/* Right Column: Sections 2, 4, 5 */}
              <div className="lg:col-span-4 space-y-3">
                {/* Section 2: Fog Monitoring */}
                <FogMonitoring />

                {/* Section 4: Safety Alerts */}
                <SafetyAlerts />

                {/* Section 5: System Status */}
                <SystemStatus />
              </div>
            </div>
          </div>
        ) : (
          // ========================================================
          // DASHBOARD 2: INDIVIDUAL DUMPER SAFETY COCKPIT
          // ========================================================
          <DumperDashboard />
        )}
      </main>

      {/* 3. Industrial Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 px-4 py-2.5 text-xs text-slate-500 font-mono mt-auto select-none">
        <div className="max-w-[1720px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span className="font-bold text-slate-300">FogGuard-M</span>
            <span>— Smart Mining Safety &amp; Collision Avoidance System</span>
          </div>

          <div className="text-[11px] text-slate-400">
            <span>NIT Jamshedpur • </span>
            <span className="text-amber-400 font-bold uppercase">Simulated Telemetry</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function Home() {
  return (
    <MineProvider>
      <DashboardContent />
    </MineProvider>
  );
}
