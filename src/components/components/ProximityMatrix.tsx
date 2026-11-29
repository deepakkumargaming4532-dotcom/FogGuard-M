'use client';

// FogGuard-M Simplified Vehicle-to-Vehicle (V2V) Proximity Panel
// Focuses on active collision warnings and V2V communication status without excessive labels.

import React from 'react';
import { Radar, ShieldAlert, CheckCircle2 } from 'lucide-react';
import { useMine } from '../../context/MineContext';

export const ProximityMatrix: React.FC = () => {
  const { nearestPair, dumpers } = useMine();

  const getHazardLevel = (dist: number) => {
    if (dist < 18) {
      return {
        label: 'COLLISION RISK',
        color: 'text-red-400 bg-red-950/70 border-red-700',
        badge: 'bg-red-500 text-white animate-pulse',
        action: 'AUTOMATIC BRAKING ACTIVE',
      };
    }
    if (dist < 35) {
      return {
        label: 'PROXIMITY CAUTION',
        color: 'text-amber-400 bg-amber-950/70 border-amber-700',
        badge: 'bg-amber-500 text-slate-950 font-bold',
        action: 'MAINTAIN SAFE DISTANCE',
      };
    }
    return {
      label: 'SAFE DISTANCE',
      color: 'text-emerald-400 bg-emerald-950/40 border-emerald-800/80',
      badge: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40',
      action: 'HAUL CORRIDOR CLEAR',
    };
  };

  const currentStatus = nearestPair ? getHazardLevel(nearestPair.distance) : getHazardLevel(100);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 shadow-lg text-slate-200 select-none">
      {/* Header */}
      <div className="flex items-center justify-between mb-2.5 pb-2 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Radar className="w-4 h-4 text-amber-400" />
          <h2 className="text-xs font-bold tracking-wider text-slate-100 uppercase font-mono">
            V2V Proximity Monitoring
          </h2>
        </div>
        <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-400">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          <span>V2V LINK: 6 NODES</span>
        </div>
      </div>

      {/* Closest Vehicles Separation Display */}
      {nearestPair && (
        <div className={`p-3 rounded-lg border mb-2.5 transition-colors ${currentStatus.color}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider block text-slate-400">
                  Closest Approach
                </span>
                <span className="text-sm font-bold font-mono text-white">
                  {nearestPair.d1.id} ↔ {nearestPair.d2.id}
                </span>
              </div>
            </div>

            <div className="text-right">
              <span className="text-[10px] text-slate-400 uppercase font-mono block">Separation</span>
              <span className="text-xl font-bold font-mono tracking-tight text-white">
                {nearestPair.distance} <span className="text-xs font-normal text-slate-400">meters</span>
              </span>
            </div>
          </div>

          <div className="mt-2 pt-1.5 border-t border-slate-800/70 flex items-center justify-between text-[11px]">
            <span className={`px-2 py-0.2 rounded text-[9px] font-bold uppercase tracking-wider ${currentStatus.badge}`}>
              {currentStatus.label}
            </span>
            <span className="font-mono text-[10px] opacity-90">{currentStatus.action}</span>
          </div>
        </div>
      )}

      {/* Simplified Safety Spacing Bar */}
      <div className="bg-slate-950/70 rounded-lg p-2 border border-slate-800/80">
        <div className="flex justify-between text-[10px] text-slate-400 mb-1 font-mono">
          <span>Safety Spacing</span>
          <span>Legal Threshold: 30m</span>
        </div>
        <div className="grid grid-cols-3 gap-1 h-2 rounded overflow-hidden bg-slate-800/80">
          <div className="bg-red-500/80 rounded-sm"></div>
          <div className="bg-amber-500/80 rounded-sm"></div>
          <div className="bg-emerald-500/80 rounded-sm"></div>
        </div>
      </div>
    </div>
  );
};
