'use client';

import React, { useMemo, useState } from 'react';
import { Sprout } from 'lucide-react';
import { BIOMES, BIOME_LIST } from '@/src/domain/garden/constants';
import type { BiomeId, ContributionLevel } from '@/src/domain/garden/entities';
import {
  SegmentedControl,
  type SegmentedOption,
} from '@/src/presentation/components/ui/SegmentedControl';
import { SurfaceCard } from '@/src/presentation/components/ui/SurfaceCard';
import { IsometricFlora } from '@/src/presentation/views/garden/GardenFlora';

interface ShowcaseTile {
  id: string;
  weekIndex: number;
  dayIndex: number;
  level: ContributionLevel;
  count: number;
  label: string;
  seed: number;
}

const SAMPLE_LEVEL_MATRIX: ContributionLevel[][] = [
  [0, 1, 2, 1, 3, 2, 0],
  [1, 2, 3, 2, 4, 2, 1],
  [0, 1, 1, 3, 2, 1, 0],
  [2, 3, 4, 2, 3, 4, 2],
  [1, 2, 2, 4, 3, 2, 1],
  [0, 2, 3, 3, 4, 3, 1],
  [1, 1, 2, 1, 2, 3, 2],
  [2, 4, 3, 4, 2, 1, 0],
  [1, 3, 4, 3, 4, 2, 1],
  [0, 2, 2, 3, 3, 2, 1],
  [1, 2, 4, 4, 3, 2, 2],
  [2, 3, 3, 2, 4, 3, 1],
];

const SAMPLE_DATES = [
  'Sep 14',
  'Sep 21',
  'Sep 28',
  'Oct 5',
  'Oct 12',
  'Oct 19',
  'Oct 26',
  'Nov 2',
  'Nov 9',
  'Nov 16',
  'Nov 23',
  'Nov 30',
];

const BIOME_OPTIONS: SegmentedOption<BiomeId>[] = BIOME_LIST.map((b) => ({
  value: b.id,
  label: b.name.split(' ')[0],
}));

function getPreviewColors(
  biome: BiomeId,
  level: ContributionLevel,
  isDark: boolean
) {
  const theme = BIOMES[biome];
  if (level === 0) {
    return isDark
      ? { top: '#1A1A1A', left: '#121212', right: '#0A0A0A' }
      : {
          top: theme.soilBase,
          left: theme.soilSideLeft,
          right: theme.soilSideRight,
        };
  }
  if (biome === 'spring') {
    const tops = [theme.soilBase, '#BCEFD0', '#7EE3A8', '#4ADE80', '#22C55E'];
    const lefts = [
      theme.soilSideLeft,
      '#86D6A5',
      '#4CC882',
      '#26B55D',
      '#16A34A',
    ];
    const rights = [
      theme.soilSideRight,
      '#6AC08B',
      '#37AC6A',
      '#1B9A4C',
      '#15803D',
    ];
    return { top: tops[level], left: lefts[level], right: rights[level] };
  }
  if (biome === 'summer') {
    const tops = [theme.soilBase, '#D3EF9E', '#A7DF55', '#58C15D', '#22954E'];
    const lefts = [
      theme.soilSideLeft,
      '#AED36E',
      '#83C031',
      '#389F43',
      '#19793D',
    ];
    const rights = [
      theme.soilSideRight,
      '#93B954',
      '#69A11E',
      '#298434',
      '#145D2F',
    ];
    return { top: tops[level], left: lefts[level], right: rights[level] };
  }
  if (biome === 'autumn') {
    const tops = [theme.soilBase, '#FDE68A', '#FCD34D', '#FB923C', '#EF4444'];
    const lefts = [
      theme.soilSideLeft,
      '#F5C451',
      '#EAB308',
      '#EA580C',
      '#DC2626',
    ];
    const rights = [
      theme.soilSideRight,
      '#D9A233',
      '#CA8A04',
      '#C2410C',
      '#B91C1C',
    ];
    return { top: tops[level], left: lefts[level], right: rights[level] };
  }
  const tops = [theme.soilBase, '#CCFBF1', '#5EEAD4', '#2DD4BF', '#14B8A6'];
  const lefts = [
    theme.soilSideLeft,
    '#99E6DA',
    '#33C7B2',
    '#17B09D',
    '#0D9488',
  ];
  const rights = [
    theme.soilSideRight,
    '#75CFC1',
    '#22A896',
    '#0F8E7F',
    '#0F766E',
  ];
  return { top: tops[level], left: lefts[level], right: rights[level] };
}

interface LandingGardenShowcaseProps {
  biome: BiomeId;
  isDark: boolean;
  onSelectBiome: (biome: BiomeId) => void;
}

export function LandingGardenShowcase({
  biome,
  isDark,
  onSelectBiome,
}: LandingGardenShowcaseProps) {
  const [activeTileId, setActiveTileId] = useState<string>('8-4');
  const theme = BIOMES[biome];

  const tiles = useMemo<ShowcaseTile[]>(() => {
    const items: ShowcaseTile[] = [];
    for (let w = 0; w < SAMPLE_LEVEL_MATRIX.length; w++) {
      for (let d = 0; d < 7; d++) {
        const level = SAMPLE_LEVEL_MATRIX[w][d];
        const count = level === 0 ? 0 : level * 3 + ((w + d) % 4);
        items.push({
          id: `${w}-${d}`,
          weekIndex: w,
          dayIndex: d,
          level,
          count,
          label: `${SAMPLE_DATES[w]} · Week ${w + 1}`,
          seed: w * 7 + d + 5,
        });
      }
    }
    items.sort((a, b) => a.weekIndex + a.dayIndex - (b.weekIndex + b.dayIndex));
    return items;
  }, []);

  const activeTile = tiles.find((t) => t.id === activeTileId) ?? tiles[0];

  const hw = 18;
  const hh = 9.5;
  const baseSlabDepth = 7;
  const originX = 185;
  const originY = 58;

  return (
    <SurfaceCard className="h-full flex flex-col justify-between">
      {/* Interactive Preview Header */}
      <div className="px-4 sm:px-5 py-3.5 border-b border-slate-200 dark:border-[#262626] flex flex-wrap items-center justify-between gap-3">
        <SegmentedControl
          ariaLabel="Preview biome"
          value={biome}
          options={BIOME_OPTIONS}
          onChange={onSelectBiome}
        />

        <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-[#A1A1AA]">
          <Sprout
            className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0"
            aria-hidden="true"
          />
          <span className="font-mono font-semibold text-slate-900 dark:text-[#F4F4F5]">
            {activeTile.count} commits
          </span>
          <span aria-hidden="true">·</span>
          <span>{theme.stageNames[activeTile.level]}</span>
        </div>
      </div>

      {/* Isometric Terrace SVG Preview */}
      <div className="px-3 py-4 sm:px-5 sm:py-5 bg-gradient-to-b from-slate-50/70 to-white dark:from-[#080808] dark:to-[#080808] flex-1 flex items-center justify-center">
        <svg
          viewBox="0 0 510 265"
          role="img"
          aria-label={`Interactive ${theme.name} isometric contribution preview`}
          className="w-full h-auto max-h-[270px] select-none"
        >
          <ellipse
            cx={255}
            cy={168}
            rx={210}
            ry={76}
            fill={isDark ? 'rgba(16,185,129,0.06)' : 'rgba(15,23,42,0.045)'}
          />
          {tiles.map((tile) => {
            const cx = originX + (tile.weekIndex - tile.dayIndex) * hw;
            const cy = originY + (tile.weekIndex + tile.dayIndex) * hh;
            const lift = tile.level === 0 ? 0 : tile.level * 3.8;
            const totalDepth = baseSlabDepth + lift;
            const topY = cy - lift;
            const colors = getPreviewColors(biome, tile.level, isDark);
            const isSelected = tile.id === activeTile.id;
            const strokeColor = isSelected
              ? theme.accentHex
              : isDark
                ? 'rgba(255,255,255,0.1)'
                : 'rgba(15,23,42,0.14)';

            return (
              <g
                key={tile.id}
                onMouseEnter={() => setActiveTileId(tile.id)}
                onClick={() => setActiveTileId(tile.id)}
                className="cursor-pointer"
              >
                <polygon
                  points={`${cx - hw},${topY} ${cx},${topY + hh} ${cx},${topY + hh + totalDepth} ${cx - hw},${topY + totalDepth}`}
                  fill={colors.left}
                  stroke={strokeColor}
                  strokeWidth={isSelected ? 1.1 : 0.45}
                />
                <polygon
                  points={`${cx},${topY + hh} ${cx + hw},${topY} ${cx + hw},${topY + totalDepth} ${cx},${topY + hh + totalDepth}`}
                  fill={colors.right}
                  stroke={strokeColor}
                  strokeWidth={isSelected ? 1.1 : 0.45}
                />
                <polygon
                  points={`${cx},${topY - hh} ${cx + hw},${topY} ${cx},${topY + hh} ${cx - hw},${topY}`}
                  fill={colors.top}
                  stroke={strokeColor}
                  strokeWidth={isSelected ? 1.2 : 0.55}
                />
                <g
                  transform={`translate(${cx}, ${topY}) scale(1.22) translate(${-cx}, ${-topY})`}
                >
                  <IsometricFlora
                    level={tile.level}
                    biome={biome}
                    seed={tile.seed}
                    cx={cx}
                    cy={topY}
                    animated={tile.level >= 2}
                  />
                </g>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Bottom Biome Stage Bar */}
      <div className="px-4 sm:px-5 py-3 border-t border-slate-200 dark:border-[#262626] flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-[#A1A1AA]">
        <span className="font-medium text-slate-800 dark:text-[#F4F4F5]">
          {theme.name}
        </span>
        <div className="flex flex-wrap items-center gap-3">
          {([1, 2, 3, 4] as const).map((lvl) => (
            <span key={lvl} className="inline-flex items-center gap-1.5">
              <span
                className="w-2 h-2 rounded-xs shrink-0"
                style={{ backgroundColor: theme.levelColors[lvl] }}
              />
              <span>{theme.stageNames[lvl]}</span>
            </span>
          ))}
        </div>
      </div>
    </SurfaceCard>
  );
}
