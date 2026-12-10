'use client';

import React, { useCallback, useMemo, useRef, useState } from 'react';
import { BIOMES, MONTH_ABBR } from '@/src/domain/garden/constants';
import type {
  BiomeId,
  ContributionDay,
  ContributionLevel,
  ViewMode,
} from '@/src/domain/garden/entities';
import { dateHash, formatGardenDate } from '@/src/domain/garden/metrics';
import { IsometricFlora } from '@/src/presentation/views/garden/GardenFlora';

interface GardenCanvasProps {
  days: ContributionDay[];
  weeksCount: number;
  biome: BiomeId;
  viewMode: ViewMode;
  isDark?: boolean;
  selectedDay: ContributionDay | null;
  onSelectDay: (day: ContributionDay | null) => void;
  svgRef?: React.RefObject<SVGSVGElement | null>;
}

interface MonthMarker {
  label: string;
  weekIndex: number;
}

interface SvgBoardProps {
  days: ContributionDay[];
  effectiveWeeks: number;
  biome: BiomeId;
  isDark: boolean;
  selectedDate: string | null;
  monthMarkers: MonthMarker[];
  svgRef?: React.RefObject<SVGSVGElement | null>;
  onHoverDay: (e: React.MouseEvent, day: ContributionDay) => void;
  onSelectDay: (day: ContributionDay) => void;
  onClearHover: () => void;
}

function getColumnLift(level: ContributionLevel, count: number): number {
  if (level === 0) return 0;
  const bonus = Math.min(4, Math.floor(count / 6));
  return level * 3.5 + bonus;
}

function getColumnColors(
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

const BotanicalMapSvg = React.memo(function BotanicalMapSvg({
  days,
  effectiveWeeks,
  biome,
  isDark,
  selectedDate,
  monthMarkers,
  svgRef,
  onHoverDay,
  onSelectDay,
  onClearHover,
}: SvgBoardProps) {
  const theme = BIOMES[biome];
  const cellSize = 14;
  const gap = 3;
  const step = cellSize + gap;
  const padLeft = 36;
  const padTop = 28;
  const padRight = 16;
  const padBottom = 16;
  const svgWidth = padLeft + effectiveWeeks * step + padRight;
  const svgHeight = padTop + 7 * step + padBottom;

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${svgWidth} ${svgHeight}`}
      onMouseLeave={onClearHover}
      className="w-full min-w-[780px] h-auto select-none"
      role="img"
      aria-label="Botanical contribution map"
    >
      {monthMarkers.map((m) => (
        <text
          key={`${m.label}-${m.weekIndex}`}
          x={padLeft + m.weekIndex * step}
          y={16}
          fontSize={10}
          fontWeight={500}
          className="fill-slate-500 dark:fill-[#A1A1AA]"
          style={{ fontFamily: 'var(--font-sans), system-ui, sans-serif' }}
        >
          {m.label}
        </text>
      ))}

      {[
        { row: 1, label: 'Mon' },
        { row: 3, label: 'Wed' },
        { row: 5, label: 'Fri' },
      ].map((w) => (
        <text
          key={w.label}
          x={4}
          y={padTop + w.row * step + cellSize * 0.72}
          fontSize={9.5}
          fontWeight={500}
          className="fill-slate-400 dark:fill-[#737373]"
          style={{ fontFamily: 'var(--font-sans), system-ui, sans-serif' }}
        >
          {w.label}
        </text>
      ))}

      {days.map((day) => {
        const x = padLeft + day.weekIndex * step;
        const y = padTop + day.weekday * step;
        const cx = x + cellSize / 2;
        const cy = y + cellSize / 2;
        const isSelected = selectedDate === day.date;
        const fillColor = theme.levelColors[day.level];

        return (
          <g
            key={day.date}
            onMouseEnter={(e) => onHoverDay(e, day)}
            onMouseMove={(e) => onHoverDay(e, day)}
            onClick={() => onSelectDay(day)}
            className="cursor-pointer focus:outline-none"
            tabIndex={0}
            role="button"
            aria-label={`${formatGardenDate(day.date)}: ${day.count} contributions, ${theme.stageNames[day.level]}`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectDay(day);
              }
            }}
          >
            <rect
              x={x}
              y={y}
              width={cellSize}
              height={cellSize}
              rx={3}
              fill={
                day.level === 0
                  ? isDark
                    ? '#161616'
                    : theme.gridEmpty
                  : fillColor
              }
              fillOpacity={day.level === 0 ? 1 : isDark ? 0.28 : 0.24}
              stroke={
                isSelected
                  ? isDark
                    ? '#F4F4F5'
                    : '#0F172A'
                  : day.level === 0
                    ? isDark
                      ? '#262626'
                      : 'rgba(148,163,184,0.28)'
                    : fillColor
              }
              strokeWidth={isSelected ? 1.6 : 0.8}
            />

            {day.level === 0 && (
              <circle
                cx={cx}
                cy={cy}
                r={1.1}
                fill={isDark ? '#3F3F46' : '#94A3B8'}
                opacity={isDark ? 0.85 : 0.45}
              />
            )}
            {day.level === 1 && (
              <g>
                <circle cx={cx - 1.5} cy={cy} r={2.1} fill={fillColor} />
                <circle
                  cx={cx + 1.5}
                  cy={cy - 0.6}
                  r={1.8}
                  fill={fillColor}
                  opacity={0.85}
                />
              </g>
            )}
            {day.level === 2 && (
              <g>
                <circle
                  cx={cx}
                  cy={cy}
                  r={4.2}
                  fill={fillColor}
                  opacity={0.35}
                />
                <circle cx={cx - 1.8} cy={cy} r={1.5} fill={fillColor} />
                <circle cx={cx + 1.8} cy={cy} r={1.5} fill={fillColor} />
                <circle cx={cx} cy={cy - 1.8} r={1.5} fill={fillColor} />
                <circle cx={cx} cy={cy + 1.8} r={1.5} fill={fillColor} />
                <circle
                  cx={cx}
                  cy={cy}
                  r={1.3}
                  fill={
                    biome === 'spring'
                      ? '#F472B6'
                      : biome === 'autumn'
                        ? '#FBBF24'
                        : '#FACC15'
                  }
                />
              </g>
            )}
            {day.level === 3 && (
              <g>
                <circle cx={cx} cy={cy} r={5.1} fill={fillColor} />
                <circle
                  cx={cx - 1.4}
                  cy={cy - 1.4}
                  r={2.2}
                  fill="#FFFFFF"
                  opacity={0.22}
                />
                <circle
                  cx={cx + 1.8}
                  cy={cy + 1.2}
                  r={1.1}
                  fill={
                    biome === 'spring'
                      ? '#FBCFE8'
                      : biome === 'autumn'
                        ? '#FEF08A'
                        : '#E0F2FE'
                  }
                />
              </g>
            )}
            {day.level === 4 && (
              <g>
                <circle cx={cx} cy={cy} r={5.8} fill={fillColor} />
                <circle
                  cx={cx - 1.5}
                  cy={cy - 1.5}
                  r={3.0}
                  fill={
                    biome === 'spring'
                      ? '#F472B6'
                      : biome === 'autumn'
                        ? '#F59E0B'
                        : '#4ADE80'
                  }
                  opacity={0.75}
                />
                <circle
                  cx={cx + 1.2}
                  cy={cy + 1.0}
                  r={1.5}
                  fill={
                    biome === 'spring'
                      ? '#FFF1F2'
                      : biome === 'autumn'
                        ? '#FDE047'
                        : '#DCFCE7'
                  }
                />
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
});

const IsometricCourtyardSvg = React.memo(function IsometricCourtyardSvg({
  days,
  effectiveWeeks,
  biome,
  isDark,
  selectedDate,
  monthMarkers,
  svgRef,
  onHoverDay,
  onSelectDay,
  onClearHover,
}: SvgBoardProps) {
  const theme = BIOMES[biome];
  const splitWeek = Math.ceil(effectiveWeeks / 2);

  const tw = 15.0;
  const th = 8.2;
  const ox = 355;
  const oy = 96;
  const plinthDepth = 20;
  const baseTileDepth = 5;

  const colsBedA = Math.max(1, splitWeek) - 1;
  const colsBedB = Math.max(1, effectiveWeeks - splitWeek) - 1;
  const maxCols = Math.max(colsBedA, colsBedB);

  const isoPt = (col: number, row: number) => ({
    x: ox + (col - row) * tw,
    y: oy + (col + row) * th,
  });

  const makeTerraceCorners = (
    cMin: number,
    cMax: number,
    rMin: number,
    rMax: number,
    pad = 0.55
  ) => ({
    n: isoPt(cMin - pad, rMin - pad),
    e: isoPt(cMax + 1 + pad, rMin - pad),
    s: isoPt(cMax + 1 + pad, rMax + 1 + pad),
    w: isoPt(cMin - pad, rMax + 1 + pad),
  });

  const courtyardDays = useMemo(() => {
    return days
      .map((day) => {
        const isSecondHalf = day.weekIndex >= splitWeek;
        const col = isSecondHalf ? day.weekIndex - splitWeek : day.weekIndex;
        const row = isSecondHalf ? day.weekday + 10 : day.weekday;
        return { day, col, row, seed: dateHash(day.date) };
      })
      .sort((a, b) => {
        const depthA = a.col + a.row;
        const depthB = b.col + b.row;
        if (depthA !== depthB) return depthA - depthB;
        return a.col - b.col;
      });
  }, [days, splitWeek]);

  const courtyardBase = makeTerraceCorners(0, maxCols, 0, 16, 1.05);
  const bedA = makeTerraceCorners(0, colsBedA, 0, 6, 0.45);
  const bedB = makeTerraceCorners(0, colsBedB, 10, 16, 0.45);
  const streamDeck = makeTerraceCorners(0, maxCols, 7.1, 8.9, 0.4);

  const viewWidth = Math.max(820, Math.ceil(courtyardBase.e.x + 48));
  const viewHeight = Math.max(
    510,
    Math.ceil(courtyardBase.s.y + plinthDepth + 52)
  );

  const streamColors = isDark
    ? { top: '#10222B', edge: '#1C3947', ripple: '#38BDF8' }
    : biome === 'winter'
      ? { top: '#BAE6FD', edge: '#7DD3FC', ripple: '#F0F9FF' }
      : biome === 'autumn'
        ? { top: '#7DD3FC', edge: '#38BDF8', ripple: '#E0F2FE' }
        : { top: '#67E8F9', edge: '#22D3EE', ripple: '#ECFEFF' };

  const plinthTopFill = isDark ? '#141414' : theme.soilRim;
  const plinthLeftFill = isDark ? '#0D0D0D' : theme.soilSideLeft;
  const plinthRightFill = isDark ? '#070707' : theme.soilSideRight;
  const bedFill = isDark ? '#080808' : theme.soilBase;

  const steppingCol1 = Math.floor(maxCols * 0.25);
  const steppingCol2 = Math.floor(maxCols * 0.72);

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${viewWidth} ${viewHeight}`}
      onMouseLeave={onClearHover}
      className="w-full min-w-[740px] h-auto select-none"
      role="img"
      aria-label="Isometric contribution garden courtyard"
    >
      <defs>
        <radialGradient id="garden-sunlight" cx="35%" cy="25%" r="65%">
          <stop
            offset="0%"
            stopColor={theme.accentHex}
            stopOpacity={isDark ? '0.14' : '0.10'}
          />
          <stop offset="100%" stopColor={theme.accentHex} stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse
        cx={viewWidth * 0.5}
        cy={viewHeight * 0.5}
        rx={viewWidth * 0.44}
        ry={viewHeight * 0.42}
        fill="url(#garden-sunlight)"
      />

      <polygon
        points={`${courtyardBase.n.x},${courtyardBase.n.y + plinthDepth + 10} ${courtyardBase.e.x + 8},${courtyardBase.e.y + plinthDepth + 10} ${courtyardBase.s.x},${courtyardBase.s.y + plinthDepth + 14} ${courtyardBase.w.x - 8},${courtyardBase.w.y + plinthDepth + 10}`}
        fill={isDark ? 'rgba(0, 0, 0, 0.7)' : 'rgba(15, 23, 42, 0.11)'}
      />

      <polygon
        points={`${courtyardBase.w.x},${courtyardBase.w.y} ${courtyardBase.s.x},${courtyardBase.s.y} ${courtyardBase.s.x},${courtyardBase.s.y + plinthDepth} ${courtyardBase.w.x},${courtyardBase.w.y + plinthDepth}`}
        fill={plinthLeftFill}
      />
      <polygon
        points={`${courtyardBase.s.x},${courtyardBase.s.y} ${courtyardBase.e.x},${courtyardBase.e.y} ${courtyardBase.e.x},${courtyardBase.e.y + plinthDepth} ${courtyardBase.s.x},${courtyardBase.s.y + plinthDepth}`}
        fill={plinthRightFill}
      />
      <polygon
        points={`${courtyardBase.n.x},${courtyardBase.n.y} ${courtyardBase.e.x},${courtyardBase.e.y} ${courtyardBase.s.x},${courtyardBase.s.y} ${courtyardBase.w.x},${courtyardBase.w.y}`}
        fill={plinthTopFill}
        stroke={isDark ? '#262626' : 'rgba(15, 23, 42, 0.10)'}
        strokeWidth={1.1}
      />

      <polygon
        points={`${bedA.n.x},${bedA.n.y} ${bedA.e.x},${bedA.e.y} ${bedA.s.x},${bedA.s.y} ${bedA.w.x},${bedA.w.y}`}
        fill={bedFill}
        fillOpacity={isDark ? 0.78 : 0.55}
        stroke={isDark ? '#262626' : 'rgba(15, 23, 42, 0.08)'}
        strokeWidth={0.9}
      />

      <polygon
        points={`${streamDeck.n.x},${streamDeck.n.y} ${streamDeck.e.x},${streamDeck.e.y} ${streamDeck.s.x},${streamDeck.s.y} ${streamDeck.w.x},${streamDeck.w.y}`}
        fill={streamColors.top}
        fillOpacity={0.82}
        stroke={streamColors.edge}
        strokeWidth={1}
      />

      {[0.12, 0.38, 0.56, 0.85].map((t, idx) => {
        const p1 = isoPt(maxCols * t, 7.8 + (idx % 2) * 0.4);
        const p2 = isoPt(maxCols * t + 1.4, 7.8 + (idx % 2) * 0.4);
        return (
          <line
            key={`ripple-${idx}`}
            x1={p1.x}
            y1={p1.y}
            x2={p2.x}
            y2={p2.y}
            stroke={streamColors.ripple}
            strokeWidth={1.4}
            strokeLinecap="round"
            opacity={isDark ? 0.5 : 0.75}
          />
        );
      })}

      {[steppingCol1, steppingCol2].map((sc, bridgeIdx) => (
        <g key={`bridge-${bridgeIdx}`}>
          {[7.5, 8.5].map((sr, sIdx) => {
            const pt = isoPt(sc + 0.5, sr);
            return (
              <g key={`stone-${sIdx}`}>
                <ellipse
                  cx={pt.x}
                  cy={pt.y + 1.5}
                  rx={6.5}
                  ry={3.5}
                  fill="rgba(0,0,0,0.4)"
                />
                <ellipse
                  cx={pt.x}
                  cy={pt.y}
                  rx={6.4}
                  ry={3.4}
                  fill={isDark ? '#2E2E2E' : '#E2E8F0'}
                  stroke={isDark ? '#404040' : '#94A3B8'}
                  strokeWidth={0.8}
                />
              </g>
            );
          })}
        </g>
      ))}

      <polygon
        points={`${bedB.n.x},${bedB.n.y} ${bedB.e.x},${bedB.e.y} ${bedB.s.x},${bedB.s.y} ${bedB.w.x},${bedB.w.y}`}
        fill={bedFill}
        fillOpacity={isDark ? 0.78 : 0.55}
        stroke={isDark ? '#262626' : 'rgba(15, 23, 42, 0.08)'}
        strokeWidth={0.9}
      />

      {monthMarkers.map((m) => {
        const isSecondHalf = m.weekIndex >= splitWeek;
        const pt = isSecondHalf
          ? isoPt(m.weekIndex - splitWeek + 0.5, 21.8)
          : isoPt(m.weekIndex + 0.5, -1.6);
        return (
          <text
            key={`iso-m-${m.label}-${m.weekIndex}`}
            x={pt.x}
            y={pt.y}
            fontSize={10.5}
            fontWeight={600}
            className="fill-slate-500 dark:fill-[#A1A1AA]"
            style={{ fontFamily: 'var(--font-sans), system-ui, sans-serif' }}
          >
            {m.label}
          </text>
        );
      })}

      {[
        { row: 1.4, label: 'Mon' },
        { row: 3.4, label: 'Wed' },
        { row: 5.4, label: 'Fri' },
      ].map((w) => {
        const pt = isoPt(-1.4, w.row);
        return (
          <text
            key={`iso-w-${w.label}`}
            x={pt.x}
            y={pt.y}
            fontSize={10}
            fontWeight={500}
            textAnchor="end"
            className="fill-slate-400 dark:fill-[#737373]"
            style={{ fontFamily: 'var(--font-sans), system-ui, sans-serif' }}
          >
            {w.label}
          </text>
        );
      })}

      {courtyardDays.map(({ day, col, row, seed }) => {
        const baseCenter = isoPt(col + 0.5, row + 0.5);
        const lift = getColumnLift(day.level, day.count);
        const totalDrop = lift + baseTileDepth;

        const topCx = baseCenter.x;
        const topCy = baseCenter.y - lift;

        const isSelected = selectedDate === day.date;
        const colors = getColumnColors(biome, day.level, isDark);

        const halfW = tw * 0.91;
        const halfH = th * 0.91;

        const vTop = `${topCx},${topCy - halfH}`;
        const vRight = `${topCx + halfW},${topCy}`;
        const vBottom = `${topCx},${topCy + halfH}`;
        const vLeft = `${topCx - halfW},${topCy}`;

        const bRight = `${topCx + halfW},${topCy + totalDrop}`;
        const bBottom = `${topCx},${topCy + halfH + totalDrop}`;
        const bLeft = `${topCx - halfW},${topCy + totalDrop}`;

        return (
          <g
            key={day.date}
            onMouseEnter={(e) => onHoverDay(e, day)}
            onMouseMove={(e) => onHoverDay(e, day)}
            onClick={() => onSelectDay(day)}
            className="cursor-pointer focus:outline-none"
            tabIndex={0}
            role="button"
            aria-label={`${formatGardenDate(day.date)}: ${day.count} contributions, ${theme.stageNames[day.level]}`}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectDay(day);
              }
            }}
          >
            <polygon
              points={`${vLeft} ${vBottom} ${bBottom} ${bLeft}`}
              fill={colors.left}
            />
            <polygon
              points={`${vBottom} ${vRight} ${bRight} ${bBottom}`}
              fill={colors.right}
            />
            <polygon
              points={`${vTop} ${vRight} ${vBottom} ${vLeft}`}
              fill={colors.top}
              stroke={
                isSelected
                  ? isDark
                    ? '#F4F4F5'
                    : '#0F172A'
                  : isDark
                    ? 'rgba(255, 255, 255, 0.08)'
                    : 'rgba(15, 23, 42, 0.14)'
              }
              strokeWidth={isSelected ? 1.6 : 0.6}
            />

            {isSelected && (
              <polygon
                points={`${topCx},${topCy - halfH - 1.5} ${topCx + halfW + 1.5},${topCy} ${topCx},${topCy + halfH + 1.5} ${topCx - halfW - 1.5},${topCy}`}
                fill="none"
                stroke={theme.accentHex}
                strokeWidth={1.6}
              />
            )}

            <IsometricFlora
              level={day.level}
              biome={biome}
              seed={seed}
              cx={topCx}
              cy={topCy}
            />
          </g>
        );
      })}
    </svg>
  );
});

export function GardenCanvas({
  days,
  weeksCount,
  biome,
  viewMode,
  isDark = false,
  selectedDay,
  onSelectDay,
  svgRef,
}: GardenCanvasProps) {
  const theme = BIOMES[biome];
  const effectiveWeeks = Math.max(1, weeksCount);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const [hoveredInfo, setHoveredInfo] = useState<{
    day: ContributionDay;
    x: number;
    y: number;
    width: number;
  } | null>(null);

  const handleHoverDay = useCallback(
    (e: React.MouseEvent, day: ContributionDay) => {
      onSelectDay(day);
      const rect = containerRef.current?.getBoundingClientRect();
      if (!rect) return;
      setHoveredInfo({
        day,
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        width: rect.width,
      });
    },
    [onSelectDay]
  );

  const handleSelectTile = useCallback(
    (day: ContributionDay) => {
      onSelectDay(day);
    },
    [onSelectDay]
  );

  const clearHover = useCallback(() => setHoveredInfo(null), []);

  const monthMarkers = useMemo<MonthMarker[]>(() => {
    const markers: MonthMarker[] = [];
    let lastMonth = -1;
    let lastLabeledWeek = -10;

    for (const day of days) {
      const m = parseInt(day.date.slice(5, 7), 10) - 1;
      if (m !== lastMonth) {
        lastMonth = m;
        if (day.weekIndex - lastLabeledWeek >= 3) {
          markers.push({
            label: MONTH_ABBR[m] ?? '',
            weekIndex: day.weekIndex,
          });
          lastLabeledWeek = day.weekIndex;
        }
      }
    }
    return markers;
  }, [days]);

  const selectedDate = selectedDay?.date ?? null;

  return (
    <div ref={containerRef} className="relative w-full">
      {hoveredInfo && (
        <div
          role="status"
          aria-live="polite"
          style={{
            left: `${Math.max(104, Math.min(hoveredInfo.width - 104, hoveredInfo.x))}px`,
            top: `${hoveredInfo.y < 68 ? hoveredInfo.y + 18 : hoveredInfo.y - 14}px`,
            transform:
              hoveredInfo.y < 68
                ? 'translate(-50%, 0)'
                : 'translate(-50%, -100%)',
          }}
          className="pointer-events-none absolute z-20 rounded-lg border border-slate-200 dark:border-[#2E2E2E] bg-white/95 dark:bg-[#141414]/95 backdrop-blur-sm px-3 py-2 shadow-lg whitespace-nowrap"
        >
          <div className="text-xs font-semibold text-slate-900 dark:text-[#F4F4F5]">
            {formatGardenDate(hoveredInfo.day.date)}
          </div>
          <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-slate-600 dark:text-[#A1A1AA]">
            <span
              className="inline-block w-2 h-2 rounded-xs shrink-0"
              style={{
                backgroundColor:
                  hoveredInfo.day.level === 0
                    ? isDark
                      ? '#2E2E2E'
                      : theme.soilSideRight
                    : theme.accentHex,
              }}
            />
            <span className="font-mono font-semibold text-slate-900 dark:text-[#F4F4F5]">
              {hoveredInfo.day.count}{' '}
              {hoveredInfo.day.count === 1 ? 'commit' : 'commits'}
            </span>
            <span
              aria-hidden="true"
              className="text-slate-400 dark:text-[#737373]"
            >
              ·
            </span>
            <span className="text-slate-500 dark:text-[#A1A1AA]">
              {theme.stageNames[hoveredInfo.day.level]}
            </span>
          </div>
        </div>
      )}

      <div className="w-full overflow-x-auto pb-1">
        {viewMode === 'grid' ? (
          <BotanicalMapSvg
            days={days}
            effectiveWeeks={effectiveWeeks}
            biome={biome}
            isDark={isDark}
            selectedDate={selectedDate}
            monthMarkers={monthMarkers}
            svgRef={svgRef}
            onHoverDay={handleHoverDay}
            onSelectDay={handleSelectTile}
            onClearHover={clearHover}
          />
        ) : (
          <IsometricCourtyardSvg
            days={days}
            effectiveWeeks={effectiveWeeks}
            biome={biome}
            isDark={isDark}
            selectedDate={selectedDate}
            monthMarkers={monthMarkers}
            svgRef={svgRef}
            onHoverDay={handleHoverDay}
            onSelectDay={handleSelectTile}
            onClearHover={clearHover}
          />
        )}
      </div>
    </div>
  );
}
