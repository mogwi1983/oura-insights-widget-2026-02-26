'use client';

import { useState, useEffect } from 'react';

/**
 * Gets emoji indicator based on score
 * 🟢 (≥85), 🟡 (70-84), 🔴 (<70)
 */
function getScoreEmoji(score) {
  if (score === null || score === undefined) return '⚪';
  if (score >= 85) return '🟢';
  if (score >= 70) return '🟡';
  return '🔴';
}

/**
 * Gets border/background color class based on readiness score
 * Green ≥70, Amber 50-69, Red <50
 */
function getReadinessColorClass(score) {
  if (score === null || score === undefined) return 'border-slate-600 bg-slate-800/50';
  if (score >= 70) return 'border-emerald-600/60 bg-emerald-950/20';
  if (score >= 50) return 'border-amber-600/60 bg-amber-950/20';
  return 'border-red-600/60 bg-red-950/20';
}

/**
 * Gets trend display text and styling
 */
function getTrendDisplay(trend) {
  const trends = {
    improving: { text: 'Improving', icon: '↑', class: 'text-emerald-400' },
    declining: { text: 'Declining', icon: '↓', class: 'text-red-400' },
    stable: { text: 'Stable', icon: '→', class: 'text-slate-400' },
  };
  return trends[trend] || trends.stable;
}

export default function OuraInsightsCompact() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    async function fetchOuraData() {
      try {
        const res = await fetch('/api/oura');
        if (!res.ok) throw new Error('Failed to fetch');
        const json = await res.json();
        setData(json);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchOuraData();
  }, []);

  if (loading) {
    return (
      <div className="rounded-xl border border-slate-600 bg-slate-800/50 p-4 min-h-[140px] flex items-center justify-center animate-pulse">
        <div className="text-slate-500 text-sm">Loading Oura data...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-600/40 bg-red-950/20 p-4 min-h-[140px] flex items-center justify-center">
        <div className="text-red-400 text-sm">Unable to load Oura data</div>
      </div>
    );
  }

  const readinessColorClass = getReadinessColorClass(data.readiness);
  const readinessEmoji = getScoreEmoji(data.readiness);
  const sleepEmoji = getScoreEmoji(data.sleep);
  const readinessTrend = getTrendDisplay(data.trend);

  return (
    <div
      className={`
        rounded-xl border p-4 min-h-[140px] cursor-pointer transition-all duration-300
        hover:scale-[1.02] active:scale-[0.98]
        ${readinessColorClass}
        ${expanded ? 'col-span-full md:col-span-1' : ''}
      `}
      onClick={() => setExpanded(!expanded)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setExpanded(!expanded);
        }
      }}
      aria-expanded={expanded}
      aria-label={expanded ? 'Collapse Oura insights' : 'Expand Oura insights'}
    >
      {/* Compact View */}
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">
            Oura Insights
          </span>
          <span className="text-lg" aria-hidden="true">
            {readinessEmoji}
          </span>
        </div>

        <div className="flex items-baseline gap-2 mb-1">
          <span className="text-3xl font-bold text-slate-100 tabular-nums">
            {data.readiness ?? '—'}
          </span>
          <span className="text-slate-400 text-sm">Readiness</span>
        </div>

        <p className="text-sm text-slate-300 line-clamp-2 flex-1">
          {data.insight || data.recommendation || 'No insight available'}
        </p>

        <div className="mt-2 flex items-center justify-between">
          <span className="text-xs text-slate-500">
            {expanded ? 'Tap to collapse' : 'Tap for details'}
          </span>
          <span className="text-slate-500 text-xs">{readinessTrend.icon}</span>
        </div>
      </div>

      {/* Expanded View Overlay */}
      {expanded && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={(e) => {
            if (e.target === e.currentTarget) setExpanded(false);
          }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="oura-expanded-title"
        >
          <div
            className="bg-slate-800 border border-slate-600 rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              <h2 id="oura-expanded-title" className="text-lg font-semibold text-slate-100 mb-4">
                Oura Insights — Details
              </h2>

              {/* Readiness with trend */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-400">Readiness</span>
                  <span className="text-2xl">{getScoreEmoji(data.readiness)}</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-slate-100">
                    {data.readiness ?? '—'}
                  </span>
                  <span className={`text-sm font-medium ${readinessTrend.class}`}>
                    {readinessTrend.icon} {readinessTrend.text}
                  </span>
                </div>
                {data.readiness_trend && data.readiness_trend.length > 0 && (
                  <div className="mt-2 flex gap-1 items-end h-8">
                    {data.readiness_trend.map((val, i) => (
                      <div
                        key={i}
                        className="flex-1 bg-slate-600 rounded-t min-h-[4px]"
                        style={{ height: `${Math.max(8, (val / 100) * 24)}px` }}
                        title={`Day ${i + 1}: ${val}`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Sleep with trend */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-slate-400">Sleep</span>
                  <span className="text-2xl">{sleepEmoji}</span>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-slate-100">
                    {data.sleep ?? '—'}
                  </span>
                </div>
                {data.sleep_trend && data.sleep_trend.length > 0 && (
                  <div className="mt-2 flex gap-1 items-end h-8">
                    {data.sleep_trend.map((val, i) => (
                      <div
                        key={i}
                        className="flex-1 bg-slate-600 rounded-t min-h-[4px]"
                        style={{ height: `${Math.max(8, (val / 100) * 24)}px` }}
                        title={`Day ${i + 1}: ${val}`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Resilience (if available) */}
              {data.resilience != null && (
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-slate-400">Resilience</span>
                    <span className="text-2xl">{getScoreEmoji(data.resilience)}</span>
                  </div>
                  <span className="text-4xl font-bold text-slate-100">
                    {data.resilience}
                  </span>
                </div>
              )}

              {/* Detailed recommendation */}
              <div className="border-t border-slate-600 pt-4">
                <h3 className="text-sm font-medium text-slate-400 mb-2">Recommendation</h3>
                <p className="text-slate-200">
                  {data.recommendation || data.insight || 'No specific recommendation.'}
                </p>
              </div>

              {/* Last updated */}
              {data.last_updated && (
                <p className="mt-4 text-xs text-slate-500">
                  Last updated: {new Date(data.last_updated).toLocaleString()}
                </p>
              )}

              <button
                onClick={() => setExpanded(false)}
                className="mt-6 w-full py-2 rounded-lg bg-slate-600 text-slate-200 hover:bg-slate-500 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
