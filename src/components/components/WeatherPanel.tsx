'use client';

// FogGuard-M Simplified Weather & Fog Panel
// Displays only the essential parameters: Visibility (meters), Fog Condition, and Temperature.

import React from 'react';
import { CloudFog, Eye, Thermometer } from 'lucide-react';
import { useMine } from '../../context/MineContext';
export const WeatherPanel: React.FC = () => {
  const { weather, setFogLevel } = useMine();

  const getVisibilityStatus = (meters: number) => {
    if (meters < 50) return { label: 'CRITICAL FOG', color: 'text-red-400 bg-red-950/60 border-red-800' };
    if (meters < 150) return { label: 'MODERATE FOG', color: 'text-amber-400 bg-amber-950/60 border-amber-800' };
    return { label: 'CLEAR VISIBILITY', color: 'text-emerald-400 bg-emerald-950/60 border-emerald-800' };
  };

  const status = getVisibilityStatus(weather.visibilityMeters);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 shadow-lg text-slate-200 select-none">
      {/* Header */}
      <div className="flex items-center justify-between mb-2.5 pb-2 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <CloudFog className="w-4 h-4 text-blue-400" />
          <h2 className="text-xs font-bold tracking-wider text-slate-100 uppercase font-mono">
            Weather &amp; Fog Condition
          </h2>
        </div>
        <span className={`px-2 py-0.5 rounded text-[10px] font-bold border uppercase tracking-wide ${status.color}`}>
          {status.label}
        </span>
      </div>

      {/* Main 2-Stat Row: Visibility in meters & Temperature */}
      <div className="grid grid-cols-2 gap-2.5 mb-2.5">
        {/* Visibility */}
        <div className="bg-slate-950/70 border border-slate-800 p-2.5 rounded-lg">
          <div className="flex items-center gap-1.5 text-[#889cb8] text-[11px] mb-0.5">
            <Eye className="w-3.5 h-3.5 text-blue-400" />
            <span className="font-medium">Pit Visibility</span>
          </div>
          <div className="text-xl font-bold font-mono text-white tracking-tight">
            {weather.visibilityMeters} <span className="text-xs font-normal text-slate-400">m</span>
          </div>
          {/* Simple colored bar */}
          <div className="w-full bg-slate-800 rounded-full h-1 mt-1.5 overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${
                weather.visibilityMeters < 50
                  ? 'bg-red-500'
                  : weather.visibilityMeters < 150
                  ? 'bg-amber-500'
                  : 'bg-emerald-500'
              }`}
              style={{ width: `${Math.min(100, (weather.visibilityMeters / 600) * 100)}%` }}
            ></div>
          </div>
        </div>

        {/* Temperature */}
        <div className="bg-slate-950/70 border border-slate-800 p-2.5 rounded-lg flex flex-col justify-between">
          <div className="flex items-center gap-1.5 text-[#889cb8] text-[11px]">
            <Thermometer className="w-3.5 h-3.5 text-orange-400" />
            <span className="font-medium">Temperature</span>
          </div>
          <div className="text-xl font-bold font-mono text-white tracking-tight my-0.5">
            {weather.temperatureC} <span className="text-xs font-normal text-slate-400">°C</span>
          </div>
          <span className="text-[10px] font-mono text-slate-500">
            {weather.fogLevel === 'CLEAR' ? 'Clear Skies' : 'Moisture Saturation'}
          </span>
        </div>
      </div>

      {/* Fog Simulation Buttons (Required for Competition Demonstration) */}
      <div className="flex items-center gap-1.5 pt-1">
        <span className="text-[10px] text-slate-400 font-mono shrink-0">Simulate:</span>
        <div className="grid grid-cols-3 gap-1 flex-1">
          <button
            onClick={() => setFogLevel('CLEAR')}
            className={`py-1 px-2 rounded text-[10px] font-medium transition-all ${
              weather.fogLevel === 'CLEAR'
                ? 'bg-emerald-600 text-white font-bold shadow'
                : 'bg-slate-800/80 text-slate-400 hover:text-slate-200'
            }`}
          >
            Clear (600m)
          </button>
          <button
            onClick={() => setFogLevel('MODERATE_FOG')}
            className={`py-1 px-2 rounded text-[10px] font-medium transition-all ${
              weather.fogLevel === 'MODERATE_FOG'
                ? 'bg-amber-600 text-white font-bold shadow'
                : 'bg-slate-800/80 text-slate-400 hover:text-slate-200'
            }`}
          >
            Mod. Fog (120m)
          </button>
          <button
            onClick={() => setFogLevel('DENSE_FOG')}
            className={`py-1 px-2 rounded text-[10px] font-medium transition-all ${
              weather.fogLevel === 'DENSE_FOG'
                ? 'bg-red-600 text-white font-bold shadow animate-pulse'
                : 'bg-slate-800/80 text-slate-400 hover:text-slate-200'
            }`}
          >
            Dense Fog (45m)
          </button>
        </div>
      </div>
    </div>
  );
};
