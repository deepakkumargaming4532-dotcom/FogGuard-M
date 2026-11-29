'use client';

// FogGuard-M Section 2: Fog Monitoring Panel
// Displays current visibility in meters, fog condition (Clear/Moderate/Dense), and 3 simple simulation buttons.

import React from 'react';
import { CloudFog, Eye } from 'lucide-react';
import { useMine } from './src/context/MineContext';

export const FogMonitoring: React.FC = () => {
  const { weather, setFogLevel } = useMine();

  const getFogBadge = () => {
    switch (weather.fogLevel) {
      case 'DENSE_FOG':
        return { label: 'DENSE FOG', badge: 'bg-red-600 text-white animate-pulse', barColor: 'bg-red-500' };
      case 'MODERATE_FOG':
        return { label: 'MODERATE FOG', badge: 'bg-amber-500 text-slate-950 font-bold', barColor: 'bg-amber-500' };
      default:
        return { label: 'CLEAR SIGHT', badge: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40', barColor: 'bg-emerald-500' };
    }
  };

  const fogInfo = getFogBadge();

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 shadow-md text-slate-200 select-none">
      {/* Header */}
      <div className="flex items-center justify-between mb-2.5 pb-2 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <CloudFog className="w-4 h-4 text-blue-400" />
          <h2 className="text-xs font-bold tracking-wider text-slate-100 uppercase font-mono">
            FOG MONITORING
          </h2>
        </div>
        <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${fogInfo.badge}`}>
          {fogInfo.label}
        </span>
      </div>

      {/* Visibility in Meters */}
      <div className="bg-slate-950/70 border border-slate-800/80 p-2.5 rounded-lg mb-2.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Eye className="w-4 h-4 text-blue-400" />
          <span className="text-xs text-slate-400 font-medium">Optical Visibility:</span>
        </div>
        <div className="text-xl font-black font-mono text-white tracking-tight">
          {weather.visibilityMeters} <span className="text-xs font-normal text-slate-400">meters</span>
        </div>
      </div>

      {/* Visual meter bar */}
      <div className="w-full bg-slate-800 rounded-full h-1.5 mb-3 overflow-hidden">
        <div
          className={`h-full transition-all duration-500 ${fogInfo.barColor}`}
          style={{ width: `${Math.min(100, (weather.visibilityMeters / 600) * 100)}%` }}
        ></div>
      </div>

      {/* 3 Simple Simulation Buttons */}
      <div>
        <span className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wide">
          Simulate Fog Level:
        </span>
        <div className="grid grid-cols-3 gap-1.5">
          <button
            onClick={() => setFogLevel('CLEAR')}
            className={`py-1.5 px-2 rounded text-xs font-mono font-bold transition-all ${
              weather.fogLevel === 'CLEAR'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700'
            }`}
          >
            Clear (600m)
          </button>
          <button
            onClick={() => setFogLevel('MODERATE_FOG')}
            className={`py-1.5 px-2 rounded text-xs font-mono font-bold transition-all ${
              weather.fogLevel === 'MODERATE_FOG'
                ? 'bg-amber-600 text-white shadow-md'
                : 'bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700'
            }`}
          >
            Moderate (120m)
          </button>
          <button
            onClick={() => setFogLevel('DENSE_FOG')}
            className={`py-1.5 px-2 rounded text-xs font-mono font-bold transition-all ${
              weather.fogLevel === 'DENSE_FOG'
                ? 'bg-red-600 text-white shadow-md animate-pulse'
                : 'bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700'
            }`}
          >
            Dense (45m)
          </button>
        </div>
      </div>
    </div>
  );
};
