'use client';

// FogGuard-M Section 1: 2D Mine Map
// Simple, clean 2D mining area map with green (safe), yellow (warning), and red (danger) vehicle markers.
// Displays only vehicle ID and basic status.

import React from 'react';
import { Layers, Compass } from 'lucide-react';
import { useMine } from '../../context/MineContext';
import { Dumper } from '../../types';

interface MineMapProps {
  onSelectDumper?: (id: string) => void;
}

export const MineMap: React.FC<MineMapProps> = ({ onSelectDumper }) => {
  const { dumpers, selectedDumperId, setSelectedDumperId, weather } = useMine();

  // Proximity collision lines (< 35m)
  const MAP_SCALE_METERS = 5;
  const proximityVectors: {
    d1: Dumper;
    d2: Dumper;
    distMeters: number;
    isCritical: boolean;
  }[] = [];

  for (let i = 0; i < dumpers.length; i++) {
    for (let j = i + 1; j < dumpers.length; j++) {
      const dx = dumpers[i].x - dumpers[j].x;
      const dy = dumpers[i].y - dumpers[j].y;
      const dist = Math.hypot(dx, dy) * MAP_SCALE_METERS;
      if (dist < 35) {
        proximityVectors.push({
          d1: dumpers[i],
          d2: dumpers[j],
          distMeters: Math.round(dist * 10) / 10,
          isCritical: dist < 18,
        });
      }
    }
  }

  const handleDumperClick = (id: string) => {
    setSelectedDumperId(id);
    if (onSelectDumper) {
      onSelectDumper(id);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-xl flex flex-col select-none">
      {/* Map Header */}
      <div className="bg-slate-950 px-4 py-2.5 border-b border-slate-800 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="p-1 rounded-md bg-blue-950 border border-blue-800 text-blue-400">
            <Layers className="w-3.5 h-3.5" />
          </div>
          <h2 className="text-xs font-bold tracking-wider text-slate-100 uppercase font-mono">
            2D MINE MAP — DUMPER LOCATIONS
          </h2>
        </div>

        {/* Status Color Legend */}
        <div className="flex items-center gap-3 text-xs font-mono">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
            <span className="text-slate-300">SAFE</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
            <span className="text-slate-300">WARNING</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse"></span>
            <span className="text-red-400 font-bold">DANGER</span>
          </div>
        </div>
      </div>

      {/* Map Canvas Viewport */}
      <div className="relative w-full h-[440px] sm:h-[480px] lg:h-[510px] bg-[#070b13] overflow-hidden">
        {/* Clean 2D Mining Area SVG */}
        <svg
          viewBox="0 0 1000 650"
          className="absolute inset-0 w-full h-full pointer-events-none"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="mineGrid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#131e2e" strokeWidth="0.8" />
            </pattern>
          </defs>

          {/* Grid Background */}
          <rect width="1000" height="650" fill="#070c14" />
          <rect width="1000" height="650" fill="url(#mineGrid)" />

          {/* Outer Boundary */}
          <rect x="20" y="20" width="960" height="610" rx="8" fill="none" stroke="#1b2a3d" strokeWidth="1.5" strokeDasharray="8 4" />

          {/* Zone Areas: Waste Dump, Crusher, Pit */}
          {/* Crusher Station */}
          <g transform="translate(670, 60)">
            <rect width="250" height="110" rx="6" fill="#0f172a" stroke="#253549" strokeWidth="1.2" />
            <text x="125" y="45" fill="#60a5fa" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
              PRIMARY CRUSHER
            </text>
            <line x1="40" y1="65" x2="210" y2="65" stroke="#f59e0b" strokeWidth="3" strokeDasharray="4 4" />
          </g>

          {/* Waste Dump Area */}
          <g transform="translate(680, 460)">
            <rect width="240" height="120" rx="6" fill="#14110d" stroke="#3d2916" strokeWidth="1.2" />
            <text x="120" y="65" fill="#b45309" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
              WASTE DUMP YARD
            </text>
          </g>

          {/* Pit Contour Terraces */}
          <ellipse cx="340" cy="330" rx="270" ry="200" fill="#0a101b" stroke="#23354a" strokeWidth="2" />
          <ellipse cx="340" cy="330" rx="200" ry="145" fill="#0d1522" stroke="#2a3e57" strokeWidth="1.8" strokeDasharray="6 3" />
          <ellipse cx="340" cy="330" rx="130" ry="90" fill="#111c2e" stroke="#385375" strokeWidth="1.5" />
          <text x="340" y="335" fill="#60a5fa" fontSize="11" fontWeight="bold" fontFamily="monospace" textAnchor="middle">
            MAIN EXCAVATION PIT
          </text>

          {/* Simple Clean Haul Roads */}
          {/* Road from Pit to Crusher */}
          <path
            d="M 340 330 Q 480 230 670 115"
            fill="none"
            stroke="#1e2d42"
            strokeWidth="30"
            strokeLinecap="round"
          />
          <path
            d="M 340 330 Q 480 230 670 115"
            fill="none"
            stroke="#f59e0b"
            strokeWidth="2"
            strokeDasharray="6 4"
          />

          {/* Road from Pit to Dump */}
          <path
            d="M 340 330 Q 520 420 680 520"
            fill="none"
            stroke="#1e2d42"
            strokeWidth="26"
            strokeLinecap="round"
          />
          <path
            d="M 340 330 Q 520 420 680 520"
            fill="none"
            stroke="#3b82f6"
            strokeWidth="1.8"
            strokeDasharray="6 4"
          />

          {/* Proximity Laser Lines Between Vehicles */}
          {proximityVectors.map((v, idx) => {
            const x1 = (v.d1.x / 100) * 1000;
            const y1 = (v.d1.y / 100) * 650;
            const x2 = (v.d2.x / 100) * 1000;
            const y2 = (v.d2.y / 100) * 650;
            const midX = (x1 + x2) / 2;
            const midY = (y1 + y2) / 2;

            return (
              <g key={`vector-${idx}`}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={v.isCritical ? '#ef4444' : '#f59e0b'}
                  strokeWidth={v.isCritical ? 3 : 2}
                  strokeDasharray={v.isCritical ? '6 3' : '8 4'}
                  className={v.isCritical ? 'animate-pulse' : ''}
                />
                <g transform={`translate(${midX}, ${midY})`}>
                  <rect
                    x="-32"
                    y="-10"
                    width="64"
                    height="20"
                    rx="4"
                    fill="#0a0f1d"
                    stroke={v.isCritical ? '#ef4444' : '#f59e0b'}
                    strokeWidth="1.5"
                  />
                  <text
                    x="0"
                    y="4"
                    fill={v.isCritical ? '#fca5a5' : '#fde68a'}
                    fontSize="10"
                    fontWeight="bold"
                    textAnchor="middle"
                    fontFamily="monospace"
                  >
                    {v.distMeters}m
                  </text>
                </g>
              </g>
            );
          })}
        </svg>

        {/* Dynamic Fog Overlay */}
        {weather.fogLevel !== 'CLEAR' && (
          <div
            className={`absolute inset-0 pointer-events-none transition-opacity duration-700 flex items-start justify-start p-3 ${
              weather.fogLevel === 'DENSE_FOG'
                ? 'opacity-65 bg-slate-200/20 backdrop-blur-[2px]'
                : 'opacity-30 bg-slate-200/10'
            }`}
          >
            <div className="bg-red-950/90 border border-red-700 text-red-200 px-3 py-1 rounded-lg text-xs font-bold font-mono shadow-lg">
              FOG ACTIVE: VISIBILITY {weather.visibilityMeters}m
            </div>
          </div>
        )}

        {/* Clean Dumpers Display: Green (Safe), Yellow (Warning), Red (Danger) */}
        {dumpers.map((dumper) => {
          const isSelected = dumper.id === selectedDumperId;
          const isDanger = dumper.status === 'HAZARD';
          const isWarning = dumper.status === 'WARNING';
          const isSafe = !isDanger && !isWarning;

          // Status label & color scheme
          let statusText = 'SAFE';
          let statusColor = 'bg-emerald-600 text-white border-emerald-400';
          let truckColor = '#10b981';

          if (isDanger) {
            statusText = 'DANGER';
            statusColor = 'bg-red-600 text-white border-red-400 animate-bounce';
            truckColor = '#ef4444';
          } else if (isWarning) {
            statusText = 'WARNING';
            statusColor = 'bg-amber-500 text-slate-950 border-amber-300 font-bold';
            truckColor = '#f59e0b';
          }

          return (
            <div
              key={dumper.id}
              onClick={() => handleDumperClick(dumper.id)}
              className="absolute cursor-pointer transition-all duration-700 -translate-x-1/2 -translate-y-1/2 z-20 group"
              style={{ left: `${dumper.x}%`, top: `${dumper.y}%` }}
              title={`Click to inspect ${dumper.name}`}
            >
              {/* Radar pulse for warning / danger */}
              {(isDanger || isWarning) && (
                <div
                  className={`absolute -inset-5 rounded-full pointer-events-none ${
                    isDanger ? 'border-2 border-red-500 bg-red-500/20 animate-ping' : 'border-2 border-amber-500 bg-amber-500/15 animate-pulse'
                  }`}
                ></div>
              )}

              {/* Selection ring */}
              {isSelected && (
                <div className="absolute -inset-3 rounded-full border-2 border-blue-400 bg-blue-500/15 pointer-events-none"></div>
              )}

              <div className="relative flex flex-col items-center">
                {/* Pill: Vehicle ID • Status */}
                <div
                  className={`flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-mono font-bold shadow-lg border whitespace-nowrap mb-1 ${statusColor}`}
                >
                  <span>{dumper.id}</span>
                  <span>•</span>
                  <span>{statusText}</span>
                </div>

                {/* Clear Dumper Truck Icon */}
                <div
                  className="transition-transform duration-500 filter drop-shadow-md"
                  style={{ transform: `rotate(${dumper.heading}deg)` }}
                >
                  <svg width="34" height="48" viewBox="0 0 34 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Direction arrow */}
                    <polygon points="17,0 13,8 21,8" fill={truckColor} />

                    {/* Wheels */}
                    <rect x="1" y="10" width="5" height="11" rx="1.5" fill="#1e293b" stroke="#475569" strokeWidth="0.8" />
                    <rect x="28" y="10" width="5" height="11" rx="1.5" fill="#1e293b" stroke="#475569" strokeWidth="0.8" />
                    <rect x="0" y="30" width="6" height="13" rx="1.5" fill="#1e293b" stroke="#475569" strokeWidth="0.8" />
                    <rect x="28" y="30" width="6" height="13" rx="1.5" fill="#1e293b" stroke="#475569" strokeWidth="0.8" />

                    {/* Main Body */}
                    <rect
                      x="5"
                      y="7"
                      width="24"
                      height="38"
                      rx="3"
                      fill={isDanger ? '#7f1d1d' : isWarning ? '#78350f' : '#064e3b'}
                      stroke={truckColor}
                      strokeWidth="1.5"
                    />

                    {/* Cab */}
                    <rect x="8" y="10" width="9" height="9" rx="1" fill="#0284c7" />

                    {/* Dump Bed */}
                    <rect
                      x="7"
                      y="21"
                      width="20"
                      height="22"
                      rx="2"
                      fill={dumper.loadStatus === 'FULL' ? '#d97706' : '#1e293b'}
                      stroke={truckColor}
                      strokeWidth="1"
                    />
                  </svg>
                </div>
              </div>
            </div>
          );
        })}

        {/* Compass */}
        <div className="absolute top-3 right-3 bg-slate-950/80 border border-slate-800 rounded-lg p-1.5 shadow-lg flex items-center gap-1.5">
          <Compass className="w-3.5 h-3.5 text-amber-400" />
          <span className="text-[9px] font-mono font-bold text-slate-200">NORTH</span>
        </div>
      </div>
    </div>
  );
};
