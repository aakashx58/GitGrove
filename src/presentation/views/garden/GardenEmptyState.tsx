'use client';

import { Search } from 'lucide-react';
import type { BiomeId, BiomeTheme } from '@/src/domain/garden/entities';
import { Button } from '@/src/presentation/components/ui/Button';
import { SurfaceCard } from '@/src/presentation/components/ui/SurfaceCard';
import { IsometricFlora } from '@/src/presentation/views/garden/GardenFlora';

interface GardenEmptyStateProps {
  biome: BiomeId;
  currentBiome: BiomeTheme;
  isDark: boolean;
  onFocusSearch: () => void;
}

export function GardenLoadingSkeleton() {
  return (
    <div className="space-y-6 sm:space-y-8 animate-pulse">
      <div className="h-28 rounded-xl border border-slate-200 dark:border-[#262626] bg-white dark:bg-[#121212]" />
      <div className="h-[360px] sm:h-[440px] rounded-xl border border-slate-200 dark:border-[#262626] bg-white dark:bg-[#121212]" />
    </div>
  );
}

export function GardenEmptyState({
  biome,
  currentBiome,
  isDark,
  onFocusSearch,
}: GardenEmptyStateProps) {
  return (
    <SurfaceCard
      id="garden-plot"
      className="px-4 sm:px-6 py-12 sm:py-16 text-center"
    >
      <div className="max-w-md mx-auto space-y-5">
        <div className="flex justify-center">
          <svg width="168" height="68" viewBox="0 0 168 68" aria-hidden="true">
            {([0, 1, 2, 3, 4] as const).map((lvl, idx) => {
              const cx = 24 + idx * 30;
              const cy = 54;
              return (
                <g key={lvl}>
                  <polygon
                    points={`${cx},${cy - 6} ${cx + 12},${cy} ${cx},${cy + 6} ${cx - 12},${cy}`}
                    fill={
                      lvl === 0 && isDark
                        ? '#1F1F1F'
                        : currentBiome.levelColors[lvl]
                    }
                    fillOpacity={lvl === 0 ? 0.9 : 0.35}
                    stroke={isDark ? '#2E2E2E' : 'rgba(15,23,42,0.14)'}
                    strokeWidth="0.7"
                  />
                  <IsometricFlora
                    level={lvl}
                    biome={biome}
                    seed={lvl + 3}
                    cx={cx}
                    cy={cy}
                  />
                </g>
              );
            })}
          </svg>
        </div>
        <div className="space-y-2">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-[#F4F4F5]">
            Ready to grow a contribution garden
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-[#A1A1AA]">
            Enter any GitHub username above to fetch their real commit calendar,
            streak analytics, and top repositories as an interactive garden
            plot.
          </p>
        </div>
        <div>
          <Button variant="primary" size="sm" onClick={onFocusSearch}>
            <Search className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Enter a GitHub Username</span>
          </Button>
        </div>
      </div>
    </SurfaceCard>
  );
}
