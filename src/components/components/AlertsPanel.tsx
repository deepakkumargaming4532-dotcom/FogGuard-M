'use client';

// FogGuard-M Simplified Safety Alerts Feed
// Compact log of active collision warnings and fog advisories.

import React from 'react';
import { Bell, AlertTriangle, AlertOctagon, Check } from 'lucide-react';
import { useMine } from '../../context/MineContext';
import { ProximityAlert, AlertSeverity } from '../../types';

export const AlertsPanel: React.FC = () => {
  const { alerts, dismissAlert } = useMine();

  const getAlertIcon = (severity: AlertSeverity) => {
    switch (severity) {
      case 'CRITICAL':
        return <AlertOctagon className="w-3.5 h-3.5 text-red-400 shrink-0 mt-0.5 animate-pulse" />;
      case 'WARNING':
        return <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />;
      default:
        return <AlertTriangle className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />;
    }
  };

  const getAlertStyle = (severity: AlertSeverity) => {
    switch (severity) {
      case 'CRITICAL':
        return 'bg-red-950/40 border-red-800/80 text-red-200';
      case 'WARNING':
        return 'bg-amber-950/40 border-amber-800/80 text-amber-200';
      default:
        return 'bg-blue-950/30 border-blue-900/60 text-blue-200';
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 shadow-lg text-slate-200 flex flex-col h-[200px] select-none">
      {/* Panel Header */}
      <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Bell className="w-4 h-4 text-amber-400" />
          <h2 className="text-xs font-bold tracking-wider text-slate-100 uppercase font-mono">
            Active Safety Alerts
          </h2>
          <span className="px-1.5 py-0.2 rounded-full bg-slate-800 text-[10px] font-mono text-slate-300">
            {alerts.length}
          </span>
        </div>
      </div>

      {/* Alerts Scrollable Feed */}
      <div className="flex-1 overflow-y-auto space-y-1.5 pr-1 custom-scrollbar">
        {alerts.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-slate-500 text-xs">
            <Check className="w-5 h-5 text-emerald-500/60 mb-1" />
            <span>No active alerts. Corridors safe.</span>
          </div>
        ) : (
          alerts.map((alert) => (
            <div
              key={alert.id}
              className={`p-2 rounded-lg border flex items-start justify-between gap-2 text-xs transition-all ${getAlertStyle(
                alert.severity
              )}`}
            >
              <div className="flex items-start gap-2">
                {getAlertIcon(alert.severity)}
                <div>
                  <p className="font-semibold text-slate-100 text-[11px] leading-tight">{alert.message}</p>
                  <div className="flex items-center gap-2 mt-1 text-[9px] text-slate-400 font-mono">
                    <span>{alert.timestamp}</span>
                    <span>•</span>
                    <span>TARGET: {alert.targetDumperId}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => dismissAlert(alert.id)}
                title="Dismiss"
                className="text-slate-500 hover:text-slate-300 px-1 py-0.5 text-xs"
              >
                &times;
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
