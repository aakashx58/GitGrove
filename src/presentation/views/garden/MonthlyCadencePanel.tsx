'use client';

import { Flame } from 'lucide-react';
import type {
  BiomeTheme,
  MonthlySummary,
  MonthlyTotal,
} from '@/src/domain/garden/entities';
import {
  SurfaceCard,
  SurfaceCardHeader,
} from '@/src/presentation/components/ui/SurfaceCard';

interface MonthlyCadencePanelProps {
  dominantWeekday: string;
  currentBiome: BiomeTheme;
  isDark: boolean;
  summary: MonthlySummary;
  inspectedMonth: MonthlyTotal | null;
  onHoverMonth: (key: string | null) => void;
}

export function MonthlyCadencePanel({
  dominantWeekday,
  currentBiome,
  isDark,
  summary,
  inspectedMonth,
  onHoverMonth,
}: MonthlyCadencePanelProps) {
  const { months, maxCount, peakMonth, activeMonthCount, averageMonthly } =
    summary;

  return (
    <SurfaceCard id="monthly-growth" className="lg:col-span-6 flex flex-col">
      <SurfaceCardHeader
        title="Monthly Bloom Cadence"
        subtitle="Commits and active days per month"
        right={
          <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-[#A1A1AA] font-mono">
            <Flame
              className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400"
              aria-hidden="true"
            />
            <span>{dominantWeekday}s peak</span>
          </div>
        }
      />

      {/* Monthly Summary Strip */}
      <div className="grid grid-cols-3 divide-x divide-slate-200 dark:divide-[#262626] border-b border-slate-200 dark:border-[#262626] bg-slate-50/70 dark:bg-[#0D0D0D]">
        <div className="px-3 sm:px-4 py-2.5 sm:py-3 min-w-0">
          <div className="text-[11px] font-medium text-slate-500 dark:text-[#737373] truncate">
            Peak Month
          </div>
          <div className="font-mono text-xs sm:text-sm font-bold text-slate-900 dark:text-[#F4F4F5] mt-0.5 truncate">
            {peakMonth && peakMonth.count > 0
              ? `${peakMonth.label} · ${peakMonth.count.toLocaleString()}`
              : '—'}
          </div>
        </div>
        <div className="px-3 sm:px-4 py-2.5 sm:py-3 min-w-0">
          <div className="text-[11px] font-medium text-slate-500 dark:text-[#737373] truncate">
            Monthly Avg
          </div>
          <div className="font-mono text-xs sm:text-sm font-bold text-slate-900 dark:text-[#F4F4F5] mt-0.5 truncate">
            {averageMonthly.toLocaleString()} commits
          </div>
        </div>
        <div className="px-3 sm:px-4 py-2.5 sm:py-3 min-w-0">
          <div className="text-[11px] font-medium text-slate-500 dark:text-[#737373] truncate">
            Active Months
          </div>
          <div className="font-mono text-xs sm:text-sm font-bold text-slate-900 dark:text-[#F4F4F5] mt-0.5">
            {activeMonthCount}
            <span className="font-normal text-slate-400 dark:text-[#737373]">
              {' '}
              / {months.length || 12}
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Monthly Bar Chart */}
      <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between gap-4 sm:gap-5 dark:bg-[#0A0A0A]">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          {inspectedMonth ? (
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-slate-600 dark:text-[#A1A1AA]">
              <span
                className="w-2.5 h-2.5 rounded-xs shrink-0"
                style={{ backgroundColor: currentBiome.accentHex }}
              />
              <span className="font-semibold text-slate-900 dark:text-[#F4F4F5]">
                {inspectedMonth.key
                  ? `${inspectedMonth.label} ${inspectedMonth.key.slice(0, 4)}`
                  : inspectedMonth.label}
              </span>
              <span
                aria-hidden="true"
                className="text-slate-400 dark:text-[#737373]"
              >
                ·
              </span>
              <span className="font-mono font-medium text-slate-900 dark:text-[#F4F4F5]">
                {inspectedMonth.count.toLocaleString()}{' '}
                {inspectedMonth.count === 1 ? 'commit' : 'commits'}
              </span>
              <span
                aria-hidden="true"
                className="text-slate-400 dark:text-[#737373]"
              >
                ·
              </span>
              <span className="font-mono">
                {inspectedMonth.activeDays}{' '}
                {inspectedMonth.activeDays === 1 ? 'active day' : 'active days'}
              </span>
            </div>
          ) : (
            <span className="text-slate-400 dark:text-[#737373]">
              Hover any month bar to inspect
            </span>
          )}
          <span className="text-[11px] text-slate-400 dark:text-[#737373] hidden sm:inline">
            Hover bar to inspect
          </span>
        </div>

        <div className="relative flex-1 min-h-[200px] sm:min-h-[210px] flex gap-2 sm:gap-3">
          <div className="flex flex-col justify-between pb-8 text-[10px] font-mono text-slate-400 dark:text-[#737373] text-right select-none shrink-0 w-6 sm:w-7">
            <span>{maxCount}</span>
            <span>{Math.round(maxCount * 0.66)}</span>
            <span>{Math.round(maxCount * 0.33)}</span>
            <span>0</span>
          </div>

          <div
            className="relative flex-1 flex flex-col"
            onMouseLeave={() => onHoverMonth(null)}
          >
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 bottom-8 flex flex-col justify-between pointer-events-none"
            >
              {[0, 1, 2, 3].map((lineIdx) => (
                <div
                  key={lineIdx}
                  className={`w-full border-t ${
                    lineIdx === 3
                      ? 'border-slate-200 dark:border-[#262626]'
                      : 'border-dashed border-slate-200/80 dark:border-[#222222]'
                  }`}
                />
              ))}
            </div>

            <div className="relative z-10 flex-1 grid grid-cols-12 gap-1 sm:gap-2 items-end h-full">
              {months.map((m) => {
                const ratio = m.count / maxCount;
                const heightPct =
                  m.count === 0 ? 4 : Math.max(8, Math.round(ratio * 100));
                const tier =
                  m.count === 0
                    ? 0
                    : ratio >= 0.72
                      ? 4
                      : ratio >= 0.42
                        ? 3
                        : ratio >= 0.18
                          ? 2
                          : 1;
                const isPeak = peakMonth?.key === m.key && m.count > 0;
                const isHovered = inspectedMonth?.key === m.key;
                const topColor = currentBiome.levelColors[tier];
                const bottomColor =
                  tier > 1
                    ? currentBiome.levelColors[tier - 1]
                    : currentBiome.levelColors[tier];
                const activeRatio = Math.min(1, m.activeDays / 25);

                return (
                  <button
                    key={m.key}
                    type="button"
                    onMouseEnter={() => onHoverMonth(m.key)}
                    onFocus={() => onHoverMonth(m.key)}
                    onClick={() => onHoverMonth(m.key)}
                    aria-label={`${m.label}: ${m.count} contributions across ${m.activeDays} active days`}
                    className="h-full flex flex-col items-center justify-end group focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded"
                  >
                    <div className="w-full flex-1 flex flex-col items-center justify-end pb-1.5">
                      <span
                        className={`font-mono text-[9px] sm:text-[10px] mb-1 transition-opacity ${
                          isHovered || isPeak
                            ? 'opacity-100 font-semibold text-slate-800 dark:text-[#F4F4F5]'
                            : 'opacity-0 group-hover:opacity-100 text-slate-500 dark:text-[#A1A1AA]'
                        }`}
                      >
                        {m.count}
                      </span>
                      <div className="w-full flex-1 flex items-end justify-center">
                        <div
                          style={{
                            height: `${heightPct}%`,
                            backgroundImage:
                              m.count === 0
                                ? undefined
                                : `linear-gradient(180deg, ${topColor} 0%, ${bottomColor} 100%)`,
                            backgroundColor:
                              m.count === 0
                                ? isDark
                                  ? '#1F1F1F'
                                  : currentBiome.soilBase
                                : undefined,
                            boxShadow:
                              isHovered && m.count > 0
                                ? `0 0 14px -2px ${topColor}66`
                                : undefined,
                          }}
                          className={`w-full max-w-[26px] rounded-t-md transition-all duration-150 ${
                            m.count === 0
                              ? 'opacity-65'
                              : isHovered
                                ? 'opacity-100 ring-1 ring-slate-900/20 dark:ring-white/30'
                                : 'opacity-90 group-hover:opacity-100'
                          }`}
                        />
                      </div>
                    </div>

                    <div className="h-8 flex flex-col items-center justify-center gap-1 w-full">
                      <span
                        className={`font-mono text-[9px] sm:text-[11px] transition-colors ${
                          isHovered
                            ? 'font-semibold text-slate-900 dark:text-[#F4F4F5]'
                            : 'text-slate-500 dark:text-[#A1A1AA]'
                        }`}
                      >
                        {m.label}
                      </span>
                      <div
                        className="w-3 sm:w-4 h-1 rounded-full bg-slate-200 dark:bg-[#1E1E1E] overflow-hidden"
                        title={`${m.activeDays} active days`}
                      >
                        <div
                          style={{
                            width: `${Math.round(activeRatio * 100)}%`,
                            backgroundColor: currentBiome.accentHex,
                          }}
                          className="h-full rounded-full"
                        />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </SurfaceCard>
  );
}
