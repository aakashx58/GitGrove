'use client';

import React from 'react';
import { Grid3X3, Layers, Sprout, Trees } from 'lucide-react';
import { BIOME_LIST } from '@/src/domain/garden/constants';
import type {
  BiomeId,
  BiomeTheme,
  ContributionDay,
  GardenPayload,
  ViewMode,
} from '@/src/domain/garden/entities';
import { formatGardenDate } from '@/src/domain/garden/metrics';
import {
  SegmentedControl,
  type SegmentedOption,
} from '@/src/presentation/components/ui/SegmentedControl';
import { SurfaceCard } from '@/src/presentation/components/ui/SurfaceCard';
import { GardenCanvas } from '@/src/presentation/views/garden/GardenCanvas';
import { IsometricFlora } from '@/src/presentation/views/garden/GardenFlora';

const VIEW_MODE_OPTIONS: SegmentedOption<ViewMode>[] = [
  {
    value: 'isometric',
    label: 'Isometric Garden',
    icon: <Layers className="w-3.5 h-3.5" aria-hidden="true" />,
  },
  {
    value: 'grid',
    label: 'Botanical Map',
    icon: <Grid3X3 className="w-3.5 h-3.5" aria-hidden="true" />,
  },
];

const BIOME_OPTIONS: SegmentedOption<BiomeId>[] = BIOME_LIST.map((b) => ({
  value: b.id,
  label: b.name.split(' ')[0],
}));

interface GardenWorkspaceProps {
  garden: GardenPayload;
  biome: BiomeId;
  currentBiome: BiomeTheme;
  viewMode: ViewMode;
  isDark: boolean;
  inspectedDay: ContributionDay | null;
  svgRef: React.RefObject<SVGSVGElement | null>;
  onSelectViewMode: (mode: ViewMode) => void;
  onSelectBiome: (biome: BiomeId) => void;
  onSelectDay: (day: ContributionDay | null) => void;
}

export function GardenWorkspace({
  garden,
  biome,
  currentBiome,
  viewMode,
  isDark,
  inspectedDay,
  svgRef,
  onSelectViewMode,
  onSelectBiome,
  onSelectDay,
}: GardenWorkspaceProps) {
  return (
    <SurfaceCard id="garden-plot">
      {/* Garden Workspace Toolbar */}
      <div className="px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-200 dark:border-[#262626] flex flex-col lg:flex-row lg:items-center justify-between gap-3.5 sm:gap-4">
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <SegmentedControl
            ariaLabel="Garden view mode"
            value={viewMode}
            options={VIEW_MODE_OPTIONS}
            onChange={onSelectViewMode}
          />
          <SegmentedControl
            ariaLabel="Garden biome"
            value={biome}
            options={BIOME_OPTIONS}
            onChange={onSelectBiome}
          />
        </div>

        {/* Live Day Tile Inspector */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600 dark:text-[#A1A1AA] min-h-[24px]">
          {inspectedDay ? (
            <>
              <Sprout
                className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0"
                aria-hidden="true"
              />
              <span className="font-medium text-slate-900 dark:text-[#F4F4F5] whitespace-nowrap">
                {formatGardenDate(inspectedDay.date)}
              </span>
              <span
                aria-hidden="true"
                className="text-slate-400 dark:text-[#737373]"
              >
                ·
              </span>
              <span className="font-mono whitespace-nowrap">
                {inspectedDay.count}{' '}
                {inspectedDay.count === 1 ? 'contribution' : 'contributions'}
              </span>
              <span
                aria-hidden="true"
                className="text-slate-400 dark:text-[#737373]"
              >
                ·
              </span>
              <span className="text-slate-500 dark:text-[#A1A1AA] whitespace-nowrap">
                {currentBiome.stageNames[inspectedDay.level]}
              </span>
            </>
          ) : (
            <span className="text-slate-400 dark:text-[#737373]">
              Hover or select any plot to inspect
            </span>
          )}
        </div>
      </div>

      {/* Garden Viewport */}
      <div className="p-3 sm:p-6 md:p-8 bg-gradient-to-b from-slate-50/70 to-white dark:from-[#080808] dark:to-[#080808]">
        <GardenCanvas
          days={garden.days}
          weeksCount={garden.weeksCount}
          biome={biome}
          viewMode={viewMode}
          isDark={isDark}
          selectedDay={inspectedDay}
          onSelectDay={onSelectDay}
          svgRef={svgRef}
        />
      </div>

      {/* Bottom Flora Legend Bar */}
      <div
        id="species-guide"
        className="px-4 sm:px-6 py-4 border-t border-slate-200 dark:border-[#262626] flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 sm:gap-4 text-xs text-slate-600 dark:text-[#A1A1AA]"
      >
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
          <Trees
            className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 shrink-0"
            aria-hidden="true"
          />
          <span className="font-medium text-slate-800 dark:text-[#F4F4F5]">
            {currentBiome.name}
          </span>
          <span aria-hidden="true">·</span>
          <span>{currentBiome.subtitle}</span>
        </div>

        <div className="flex flex-wrap items-center gap-3.5 sm:gap-5">
          {([0, 1, 2, 3, 4] as const).map((lvl) => (
            <div key={lvl} className="flex items-center gap-1.5">
              <svg
                width="24"
                height="26"
                viewBox="0 0 28 42"
                aria-hidden="true"
              >
                <polygon
                  points="14,32 24,37 14,42 4,37"
                  fill={
                    lvl === 0 && isDark
                      ? '#1F1F1F'
                      : currentBiome.levelColors[lvl]
                  }
                  fillOpacity={lvl === 0 ? 0.9 : 0.35}
                  stroke={isDark ? '#2E2E2E' : 'rgba(15,23,42,0.15)'}
                  strokeWidth="0.7"
                />
                <IsometricFlora
                  level={lvl}
                  biome={biome}
                  seed={lvl + 7}
                  cx={14}
                  cy={37}
                  animated={false}
                />
              </svg>
              <span className="whitespace-nowrap">
                {currentBiome.stageNames[lvl]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </SurfaceCard>
  );
}
