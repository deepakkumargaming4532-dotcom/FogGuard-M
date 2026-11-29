'use client';

// FogGuard-M Section 4: Safety Alerts
// Displays only important active warnings with clear red cards and short messages.

import React from 'react';
import { AlertTriangle, AlertOctagon, Check } from 'lucide-react';
import { useMine } from '../../context/MineContext';

export const SafetyAlerts: React.FC = () => {
  const { alerts, dismissAlert } = useMine();

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 shadow-md text-slate-200 select-none flex flex-col h-[180px]">
      {/* Header */}
      <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-red-400" />
          <h2 className="text-xs font-bold tracking-wider text-slate-100 uppercase font-mono">
            SAFETY ALERTS
          </h2>
        </div>
        <span className="px-1.5 py-0.2 rounded-full bg-slate-800 text-[10px] font-mono text-slate-300">
          {alerts.length} ACTIVE
        </span>
      </div>

      {/* Warning Cards Feed */}
      <div className="flex-1 overflow-y-auto space-y-1.5 pr-1 custom-scrollbar">
        {alerts.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-slate-500 text-xs">
            <Check className="w-5 h-5 text-emerald-500/70 mb-1" />
            <span>All Corridors Safe • No Alerts</span>
          </div>
        ) : (
          alerts.map((alert) => {
            const isCritical = alert.severity === 'CRITICAL';

            return (
              <div
                key={alert.id}
                className={`p-2 rounded-lg border flex items-start justify-between gap-2 text-xs transition-all ${
                  isCritical
                    ? 'bg-red-950/50 border-red-700/80 text-red-200'
                    : 'bg-amber-950/40 border-amber-700/80 text-amber-200'
                }`}
              >
                <div className="flex items-start gap-2">
                  {isCritical ? (
                    <AlertOctagon className="w-3.5 h-3.5 text-red-400 shrink-0 mt-0.5 animate-pulse" />
                  ) : (
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="font-bold text-[11px] leading-tight">
                      {alert.message}
                    </p>
                    <div className="flex items-center gap-2 mt-0.5 text-[9px] text-slate-400 font-mono">
                      <span>{alert.timestamp}</span>
                      <span>•</span>
                      <span>TARGET: {alert.targetDumperId}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => dismissAlert(alert.id)}
                  title="Dismiss alert"
                  className="text-slate-400 hover:text-white px-1 text-xs"
                >
                  &times;
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
