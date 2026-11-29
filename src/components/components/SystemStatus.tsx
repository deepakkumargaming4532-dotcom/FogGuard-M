'use client';

// FogGuard-M Section 5: System Status
// Shows GPS, Sensors, and V2V Communication status using clean green and red indicators.

import React from 'react';
import { Cpu, Radio, Navigation, Eye, CheckCircle2 } from 'lucide-react';
import { useMine } from '../../context/MineContext';

export const SystemStatus: React.FC = () => {
  const { dumpers } = useMine();

  const systems = [
    { name: 'GPS Tracking Satellites', status: 'ONLINE', isOk: true, icon: <Navigation className="w-3.5 h-3.5" /> },
    { name: 'V2V Radar Mesh Network', status: 'ACTIVE', isOk: true, icon: <Radio className="w-3.5 h-3.5" /> },
    { name: 'Fog Optical Sensors', status: 'ONLINE', isOk: true, icon: <Eye className="w-3.5 h-3.5" /> },
    { name: 'Collision Brake Assist', status: 'ARMED', isOk: true, icon: <CheckCircle2 className="w-3.5 h-3.5" /> },
  ];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 shadow-md text-slate-200 select-none">
      {/* Header */}
      <div className="flex items-center justify-between mb-2.5 pb-2 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Cpu className="w-4 h-4 text-emerald-400" />
          <h2 className="text-xs font-bold tracking-wider text-slate-100 uppercase font-mono">
            SYSTEM STATUS
          </h2>
        </div>
        <span className="text-[10px] font-mono text-emerald-400 flex items-center gap-1 font-bold">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
          ALL SYSTEMS NOMINAL
        </span>
      </div>

      {/* Clean Status Indicators List */}
      <div className="grid grid-cols-2 gap-2 text-xs">
        {systems.map((s, idx) => (
          <div
            key={idx}
            className="bg-slate-950/70 border border-slate-800/80 p-2 rounded-lg flex items-center justify-between"
          >
            <div className="flex items-center gap-1.5 text-slate-300">
              <span className="text-blue-400">{s.icon}</span>
              <span className="text-[11px] font-medium truncate max-w-[100px]">{s.name}</span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <span
                className={`w-2 h-2 rounded-full ${
                  s.isOk ? 'bg-emerald-400 shadow-sm shadow-emerald-400/50' : 'bg-red-500'
                }`}
              ></span>
              <span className="text-[10px] font-mono font-bold text-emerald-400">{s.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
