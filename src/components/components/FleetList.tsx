'use client';

// FogGuard-M Simplified Haul Fleet Overview
// Clean, compact cards showing Dumper ID, Load status (Full/Empty), Speed, and Clearance.

import React from 'react';
import { Truck, ArrowRight } from 'lucide-react';
import { useMine } from '../../context/MineContext';
import { Dumper } from '../../types';

interface FleetListProps {
  onSelectDumper: (id: string) => void;
}

export const FleetList: React.FC<FleetListProps> = ({ onSelectDumper }) => {
  const { dumpers, selectedDumperId, setSelectedDumperId } = useMine();

  const getStatusBadge = (status: Dumper['status']) => {
    switch (status) {
      case 'HAZARD':
        return <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-red-600/30 text-red-400 border border-red-600 animate-pulse">HAZARD</span>;
      case 'WARNING':
        return <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-amber-500/30 text-amber-400 border border-amber-500">WARNING</span>;
      case 'IDLE':
        return <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-slate-800 text-slate-400 border border-slate-700">IDLE</span>;
      default:
        return <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/40">ACTIVE</span>;
    }
  };

  const handleSelect = (id: string) => {
    setSelectedDumperId(id);
    onSelectDumper(id);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-lg text-slate-200 select-none">
      <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Truck className="w-4 h-4 text-amber-400" />
          <h2 className="text-xs font-bold tracking-wider text-slate-100 uppercase font-mono">
            Fleet Overview (6 Dumpers)
          </h2>
        </div>
        <span className="text-[10px] font-mono text-slate-400">Click card to open Cockpit</span>
      </div>

      {/* Grid of 6 Compact Dumper Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
        {dumpers.map((dumper) => {
          const isSelected = dumper.id === selectedDumperId;
          const isFull = dumper.loadStatus === 'FULL';
          const isConflict = dumper.status === 'HAZARD' || dumper.status === 'WARNING';

          return (
            <div
              key={dumper.id}
              onClick={() => handleSelect(dumper.id)}
              className={`p-2.5 rounded-lg border transition-all cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'bg-slate-800 border-blue-500 ring-1 ring-blue-500/50 shadow-md'
                  : isConflict
                  ? 'bg-slate-950 border-amber-500/50 hover:border-amber-400'
                  : 'bg-slate-950/70 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div>
                {/* Header: ID + Status Badge */}
                <div className="flex items-center justify-between mb-1.5">
                  <span className="font-mono font-bold text-xs text-white">{dumper.id}</span>
                  {getStatusBadge(dumper.status)}
                </div>

                {/* Load Status Pill */}
                <div className="mb-2">
                  <span
                    className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${
                      isFull
                        ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                        : 'bg-blue-500/20 text-blue-300 border border-blue-500/40'
                    }`}
                  >
                    {isFull ? `FULL (${dumper.payloadTons}T)` : 'EMPTY'}
                  </span>
                </div>

                {/* Core Metrics: Speed & Clearance */}
                <div className="space-y-0.5 text-[10px] font-mono border-t border-slate-800/80 pt-1.5 text-slate-400">
                  <div className="flex justify-between">
                    <span>Speed:</span>
                    <span className="text-white font-semibold">{dumper.speed} km/h</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Clearance:</span>
                    <span
                      className={`font-semibold ${
                        dumper.ultrasonicFrontDistance < 18
                          ? 'text-red-400 animate-pulse'
                          : dumper.ultrasonicFrontDistance < 35
                          ? 'text-amber-400'
                          : 'text-emerald-400'
                      }`}
                    >
                      {dumper.ultrasonicFrontDistance}m
                    </span>
                  </div>
                </div>
              </div>

              {/* Cockpit link */}
              <div className="mt-2 pt-1 border-t border-slate-800/60 flex items-center justify-between text-[10px] text-blue-400 group">
                <span className="group-hover:text-blue-300">Cockpit</span>
                <ArrowRight className="w-2.5 h-2.5 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
