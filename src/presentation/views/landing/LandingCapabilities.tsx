'use client';

import Link from 'next/link';
import { ArrowRight, Flame, Grid3X3, Layers } from 'lucide-react';
import { BIOMES, BIOME_LIST } from '@/src/domain/garden/constants';
import type { BiomeId } from '@/src/domain/garden/entities';
import { SurfaceCard } from '@/src/presentation/components/ui/SurfaceCard';
import { IsometricFlora } from '@/src/presentation/views/garden/GardenFlora';

interface LandingCapabilitiesProps {
  biome: BiomeId;
  isDark: boolean;
  onSelectBiome: (biome: BiomeId) => void;
}

const MINI_BARS = [24, 38, 18, 52, 46, 68, 30, 44, 72, 96, 62, 41];
const MINI_MONTHS = [
  'J',
  'F',
  'M',
  'A',
  'M',
  'J',
  'J',
  'A',
  'S',
  'O',
  'N',
  'D',
];

export function LandingCapabilities({
  biome,
  isDark,
  onSelectBiome,
}: LandingCapabilitiesProps) {
  const activeBiome = BIOMES[biome];

  return (
    <section id="features" className="space-y-6 sm:space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h2
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-[#F4F4F5]"
            style={{ textWrap: 'balance' }}
          >
            Built around real GitHub contribution data
          </h2>
          <p className="text-sm text-slate-600 dark:text-[#A1A1AA] max-w-2xl">
            Every plot, streak, and monthly chart reflects live public GitHub
            activity rather than static mock templates.
          </p>
        </div>

        <Link
          href={`/garden?biome=${encodeURIComponent(biome)}`}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
        >
          <span>Explore the live workspace</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>

      {/* Asymmetric 12-Column Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* 01: Dual Views (Wide 7 cols) */}
        <SurfaceCard className="lg:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-6">
          <div className="space-y-2">
            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-[#F4F4F5]">
              01. Dual Isometric &amp; Map Perspectives
            </h3>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-[#A1A1AA] max-w-xl">
              Inspect your contribution year as an elevated 2.5D isometric
              terrace where commit intensity raises terrain height, or toggle to
              a flat top-down Botanical Map grid.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-200 dark:border-[#262626]">
            <div className="flex items-center gap-3.5 pt-2">
              <div className="w-11 h-11 rounded-lg border border-slate-200 dark:border-[#262626] bg-slate-50 dark:bg-[#0A0A0A] flex items-center justify-center shrink-0">
                <Layers
                  className="w-5 h-5 text-emerald-700 dark:text-emerald-400"
                  aria-hidden="true"
                />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-slate-900 dark:text-[#F4F4F5]">
                  Isometric Courtyard
                </div>
                <div className="text-xs text-slate-500 dark:text-[#A1A1AA]">
                  Extruded depth &amp; animated flora
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3.5 pt-2">
              <div className="w-11 h-11 rounded-lg border border-slate-200 dark:border-[#262626] bg-slate-50 dark:bg-[#0A0A0A] flex items-center justify-center shrink-0">
                <Grid3X3
                  className="w-5 h-5 text-emerald-700 dark:text-emerald-400"
                  aria-hidden="true"
                />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-slate-900 dark:text-[#F4F4F5]">
                  Botanical Map Grid
                </div>
                <div className="text-xs text-slate-500 dark:text-[#A1A1AA]">
                  Month-aligned matrix overview
                </div>
              </div>
            </div>
          </div>
        </SurfaceCard>

        {/* 02: Four Seasonal Biomes (5 cols) */}
        <SurfaceCard
          id="biomes"
          className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-5"
        >
          <div className="space-y-2">
            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-[#F4F4F5]">
              02. Four Seasonal Biomes
            </h3>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-[#A1A1AA]">
              Switch palettes anytime—each growth level renders distinct
              seasonal species.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {BIOME_LIST.map((b) => {
              const active = b.id === biome;
              return (
                <button
                  key={b.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSelectBiome(b.id)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                    active
                      ? 'border-slate-300 dark:border-[#404040] bg-slate-100 dark:bg-[#1E1E1E] text-slate-900 dark:text-[#F4F4F5]'
                      : 'border-slate-200 dark:border-[#262626] text-slate-600 dark:text-[#A1A1AA] hover:text-slate-900 dark:hover:text-[#F4F4F5]'
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-xs shrink-0"
                    style={{ backgroundColor: b.swatchHex }}
                  />
                  <span>{b.name.split(' ')[0]}</span>
                </button>
              );
            })}
          </div>

          {/* Real SVG Flora Stage Strip (0-4) */}
          <div className="pt-3 border-t border-slate-200 dark:border-[#262626] grid grid-cols-5 gap-2 text-center">
            {([0, 1, 2, 3, 4] as const).map((lvl) => (
              <div key={lvl} className="flex flex-col items-center gap-1">
                <svg
                  width="34"
                  height="36"
                  viewBox="0 0 28 42"
                  aria-hidden="true"
                >
                  <polygon
                    points="14,32 24,37 14,42 4,37"
                    fill={
                      lvl === 0 && isDark
                        ? '#1F1F1F'
                        : activeBiome.levelColors[lvl]
                    }
                    fillOpacity={lvl === 0 ? 0.9 : 0.35}
                    stroke={isDark ? '#2E2E2E' : 'rgba(15,23,42,0.15)'}
                    strokeWidth="0.7"
                  />
                  <IsometricFlora
                    level={lvl}
                    biome={biome}
                    seed={lvl + 9}
                    cx={14}
                    cy={37}
                    animated={false}
                  />
                </svg>
                <span className="text-[11px] font-mono text-slate-500 dark:text-[#A1A1AA] truncate w-full">
                  L{lvl}
                </span>
              </div>
            ))}
          </div>
        </SurfaceCard>

        {/* 03: Streak & Monthly Cadence (5 cols) */}
        <SurfaceCard className="lg:col-span-5 p-5 sm:p-6 flex flex-col justify-between gap-5">
          <div className="space-y-2">
            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-[#F4F4F5]">
              03. Streak &amp; Bloom Cadence
            </h3>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-[#A1A1AA]">
              Inspect longest and active streaks, dominant commit weekdays, and
              monthly active consistency bars.
            </p>
          </div>

          <div className="pt-3 border-t border-slate-200 dark:border-[#262626] space-y-2.5">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-[#A1A1AA]">
              <span className="font-medium text-slate-800 dark:text-[#F4F4F5]">
                12-Month Rhythm
              </span>
              <span className="inline-flex items-center gap-1 font-mono">
                <Flame
                  className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400"
                  aria-hidden="true"
                />
                Peak weekday tracking
              </span>
            </div>
            <div className="h-20 grid grid-cols-12 gap-1.5 items-end">
              {MINI_BARS.map((pct, i) => (
                <div
                  key={i}
                  className="h-full flex flex-col items-center justify-end gap-1"
                >
                  <div
                    style={{
                      height: `${pct}%`,
                      backgroundColor:
                        pct >= 70
                          ? activeBiome.levelColors[4]
                          : pct >= 45
                            ? activeBiome.levelColors[3]
                            : activeBiome.levelColors[2],
                    }}
                    className="w-full rounded-t-xs opacity-90"
                  />
                  <span className="font-mono text-[10px] text-slate-400 dark:text-[#737373]">
                    {MINI_MONTHS[i]}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </SurfaceCard>

        {/* 04: Yearly Filtering & PNG Export (Wide 7 cols) */}
        <SurfaceCard className="lg:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-6">
          <div className="space-y-2">
            <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-[#F4F4F5]">
              04. Multi-Year History &amp; Poster Export
            </h3>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-[#A1A1AA] max-w-xl">
              Compare the rolling last 12 months against any historical calendar
              year on GitHub, browse recently cultivated repositories, and
              download a 2x-scale PNG poster matching your active theme and
              biome.
            </p>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-[#262626] flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-slate-500 dark:text-[#A1A1AA]">
              <span>Public profile &amp; repos</span>
              <span aria-hidden="true">·</span>
              <span>Calendar year filter</span>
              <span aria-hidden="true">·</span>
              <span>Light &amp; Obsidian dark exports</span>
            </div>

            <Link
              href={`/garden?biome=${encodeURIComponent(biome)}`}
              className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 dark:text-emerald-400 hover:underline underline-offset-4 whitespace-nowrap"
            >
              <span>Try PNG export in workspace</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
          </div>
        </SurfaceCard>
      </div>
    </section>
  );
}
