'use client';

// FogGuard-M Section 3: Vehicle Safety KPI Strip
// Displays active dumpers, safe vehicles, vehicles at risk, and nearest proximity distance.
// High readability, 10-second presentation clarity.

import React from 'react';
import { Truck, ShieldCheck, AlertTriangle, Radar } from 'lucide-react';
import { useMine } from './src/context/MineContext';

export const VehicleSafetyStats: React.FC = () => {
  const { dumpers, nearestPair } = useMine();

  const total = dumpers.length;
  const dangerCount = dumpers.filter((d) => d.status === 'HAZARD').length;
  const warningCount = dumpers.filter((d) => d.status === 'WARNING').length;
  const atRiskCount = dangerCount + warningCount;
  const safeCount = total - atRiskCount;

  // Nearest pair status
  const nearestDist = nearestPair ? nearestPair.distance : 100;
  const isDanger = nearestDist < 18;
  const isWarning = nearestDist >= 18 && nearestDist < 35;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 select-none">
      {/* 1. Vehicles Active */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex items-center justify-between">
        <div>
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block font-mono">
            VEHICLES ACTIVE
          </span>
          <div className="flex items-baseline gap-1.5 mt-0.5">
            <span className="text-2xl font-black font-mono text-white">{total}</span>
            <span className="text-xs text-slate-400 font-mono">Dumpers</span>
          </div>
        </div>
        <div className="w-10 h-10 rounded-lg bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-400">
          <Truck className="w-5 h-5" />
        </div>
      </div>

      {/* 2. Safe Vehicles */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex items-center justify-between">
        <div>
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block font-mono">
            SAFE VEHICLES
          </span>
          <div className="flex items-baseline gap-1.5 mt-0.5">
            <span className="text-2xl font-black font-mono text-emerald-400">{safeCount}</span>
            <span className="text-xs text-emerald-400 font-bold uppercase font-mono">CLEAR</span>
          </div>
        </div>
        <div className="w-10 h-10 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
          <ShieldCheck className="w-5 h-5" />
        </div>
      </div>

      {/* 3. Vehicles in Danger / Warning */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-md flex items-center justify-between">
        <div>
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block font-mono">
            VEHICLES AT RISK
          </span>
          <div className="flex items-baseline gap-1.5 mt-0.5">
            <span className={`text-2xl font-black font-mono ${atRiskCount > 0 ? (dangerCount > 0 ? 'text-red-400' : 'text-amber-400') : 'text-slate-400'}`}>
              {atRiskCount}
            </span>
            <span className={`text-xs font-bold uppercase font-mono ${atRiskCount > 0 ? (dangerCount > 0 ? 'text-red-400' : 'text-amber-400') : 'text-slate-400'}`}>
              {dangerCount > 0 ? 'DANGER' : atRiskCount > 0 ? 'WARNING' : 'NONE'}
            </span>
          </div>
        </div>
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${atRiskCount > 0 ? (dangerCount > 0 ? 'bg-red-500/20 border border-red-500/40 text-red-400' : 'bg-amber-500/20 border border-amber-500/40 text-amber-400') : 'bg-slate-800 border border-slate-700 text-slate-400'}`}>
          <AlertTriangle className="w-5 h-5" />
        </div>
      </div>

      {/* 4. Nearest Distance */}
      <div className={`bg-slate-900 border rounded-xl p-3 shadow-md flex items-center justify-between transition-colors ${isDanger ? 'border-red-500/60 bg-red-950/20' : isWarning ? 'border-amber-500/60 bg-amber-950/20' : 'border-slate-800'}`}>
        <div>
          <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block font-mono">
            NEAREST VEHICLE
          </span>
          <div className="flex items-baseline gap-1.5 mt-0.5">
            <span className={`text-2xl font-black font-mono ${isDanger ? 'text-red-400' : isWarning ? 'text-amber-400' : 'text-slate-200'}`}>
              {nearestDist} m
            </span>
            {nearestPair && (
              <span className="text-[11px] font-mono text-slate-400">
                ({nearestPair.d1.id} ↔ {nearestPair.d2.id})
              </span>
            )}
          </div>
        </div>
        <div className={`px-2 py-1 rounded text-[10px] font-bold font-mono uppercase ${isDanger ? 'bg-red-600 text-white animate-pulse' : isWarning ? 'bg-amber-500 text-slate-950' : 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'}`}>
          {isDanger ? 'DANGER' : isWarning ? 'WARNING' : 'SAFE'}
        </div>
      </div>
    </div>
  );
};
