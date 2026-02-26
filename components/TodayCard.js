'use client';

import OuraInsightsCompact from './OuraInsightsCompact';

/**
 * TodayCard - Main dashboard card containing today's widgets
 * Layout: 3-column grid - Oura Insights | Weight | Daily Check-in
 * Replaces the previous Stats tile with Oura Insights widget
 */
export default function TodayCard() {
  return (
    <div className="rounded-2xl border border-slate-700 bg-slate-800/50 p-4 md:p-6">
      <h2 className="text-lg font-semibold text-slate-100 mb-4">Today</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Oura Insights - Replaces Stats tile */}
        <div className="min-h-[140px]">
          <OuraInsightsCompact />
        </div>

        {/* Weight widget - placeholder for same height */}
        <div className="rounded-xl border border-slate-600 bg-slate-800/50 p-4 min-h-[140px] flex flex-col">
          <span className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">
            Weight
          </span>
          <div className="flex-1 flex items-center">
            <span className="text-3xl font-bold text-slate-100">—</span>
            <span className="text-slate-400 text-sm ml-2">kg</span>
          </div>
          <p className="text-sm text-slate-500">No data today</p>
        </div>

        {/* Daily Check-in widget - placeholder */}
        <div className="rounded-xl border border-slate-600 bg-slate-800/50 p-4 min-h-[140px] flex flex-col">
          <span className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">
            Daily Check-in
          </span>
          <div className="flex-1 flex items-center">
            <span className="text-slate-500 text-sm">Not completed</span>
          </div>
          <button className="mt-2 text-sm text-sky-400 hover:text-sky-300">
            Check in →
          </button>
        </div>
      </div>
    </div>
  );
}
