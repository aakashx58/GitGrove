'use client';

import React from 'react';
import type { BiomeId, ContributionLevel } from '@/src/domain/garden/entities';

interface FloraProps {
  level: ContributionLevel;
  biome: BiomeId;
  seed: number;
  cx: number;
  cy: number;
  animated?: boolean;
}

/**
 * Renders deterministic layered botanical SVG artwork anchored at tile top center (cx, cy).
 */
export const IsometricFlora = React.memo(function IsometricFlora({
  level,
  biome,
  seed,
  cx,
  cy,
  animated = true,
}: FloraProps) {
  if (level === 0) {
    const variant = seed % 5;
    const dx = ((seed % 7) - 3) * 1.1;
    const dy = ((seed % 3) - 1) * 0.8;

    if (variant === 0) {
      const tuftColor =
        biome === 'autumn'
          ? '#D97706'
          : biome === 'winter'
            ? '#64748B'
            : '#4ADE80';
      return (
        <g opacity={0.55}>
          <path
            d={`M ${cx + dx} ${cy + dy} Q ${cx + dx - 2.2} ${cy + dy - 3.2} ${cx + dx - 3.2} ${cy + dy - 4.2} M ${cx + dx} ${cy + dy} Q ${cx + dx + 1.8} ${cy + dy - 3.5} ${cx + dx + 2.8} ${cy + dy - 4.4}`}
            stroke={tuftColor}
            strokeWidth={1.1}
            strokeLinecap="round"
            fill="none"
          />
        </g>
      );
    }

    return (
      <g opacity={0.48}>
        <ellipse cx={cx + dx} cy={cy + dy} rx={2.3} ry={1.2} fill="#948A7A" />
        {variant % 2 === 1 && (
          <ellipse
            cx={cx - dx * 0.7 + 3}
            cy={cy - dy + 1.2}
            rx={1.3}
            ry={0.75}
            fill="#A89F8F"
          />
        )}
      </g>
    );
  }

  const swayDelay = `${((seed % 14) * 0.32).toFixed(2)}s`;
  const swayClass = animated ? 'plant-sway' : undefined;
  const flip = seed % 2 === 0 ? 1 : -1;

  if (level === 1) {
    const stemColor =
      biome === 'autumn'
        ? '#B45309'
        : biome === 'winter'
          ? '#0F766E'
          : '#15803D';
    const leafDark =
      biome === 'spring'
        ? '#22C55E'
        : biome === 'summer'
          ? '#65A30D'
          : biome === 'autumn'
            ? '#D97706'
            : '#14B8A6';
    const leafLight =
      biome === 'spring'
        ? '#86EFAC'
        : biome === 'summer'
          ? '#A3E635'
          : biome === 'autumn'
            ? '#FBBF24'
            : '#5EEAD4';

    return (
      <g
        className={swayClass}
        style={animated ? { animationDelay: swayDelay } : undefined}
      >
        <ellipse
          cx={cx}
          cy={cy + 0.6}
          rx={4.5}
          ry={2.0}
          fill="rgba(15, 23, 42, 0.16)"
        />
        <path
          d={`M ${cx} ${cy} Q ${cx + flip * 0.9} ${cy - 6} ${cx} ${cy - 11.5}`}
          stroke={stemColor}
          strokeWidth={1.6}
          strokeLinecap="round"
          fill="none"
        />
        <ellipse
          cx={cx - 3.6}
          cy={cy - 9.8}
          rx={3.8}
          ry={2.0}
          transform={`rotate(-26 ${cx - 3.6} ${cy - 9.8})`}
          fill={leafDark}
        />
        <ellipse
          cx={cx + 3.4}
          cy={cy - 11.2}
          rx={3.4}
          ry={1.85}
          transform={`rotate(24 ${cx + 3.4} ${cy - 11.2})`}
          fill={leafLight}
        />
        <ellipse
          cx={cx + flip * 0.8}
          cy={cy - 6.2}
          rx={2.1}
          ry={1.1}
          transform={`rotate(${flip * -18} ${cx + flip * 0.8} ${cy - 6.2})`}
          fill={leafLight}
          opacity={0.85}
        />
      </g>
    );
  }

  if (level === 2) {
    const leafDark =
      biome === 'spring'
        ? '#15803D'
        : biome === 'summer'
          ? '#3F6212'
          : biome === 'autumn'
            ? '#B45309'
            : '#0F766E';
    const leafLight =
      biome === 'spring'
        ? '#4ADE80'
        : biome === 'summer'
          ? '#84CC16'
          : biome === 'autumn'
            ? '#F59E0B'
            : '#2DD4BF';
    const petalColor =
      biome === 'spring'
        ? '#F9A8D4'
        : biome === 'summer'
          ? '#FACC15'
          : biome === 'autumn'
            ? '#FB923C'
            : '#E0F2FE';
    const petalAlt =
      biome === 'spring'
        ? '#FDF2F8'
        : biome === 'summer'
          ? '#FEF08A'
          : biome === 'autumn'
            ? '#FDBA74'
            : '#BAE6FD';
    const centerColor =
      biome === 'spring'
        ? '#FDE047'
        : biome === 'summer'
          ? '#78350F'
          : biome === 'autumn'
            ? '#7C2D12'
            : '#0284C7';

    return (
      <g
        className={swayClass}
        style={animated ? { animationDelay: swayDelay } : undefined}
      >
        <ellipse
          cx={cx}
          cy={cy + 0.8}
          rx={6.4}
          ry={2.8}
          fill="rgba(15, 23, 42, 0.18)"
        />
        <ellipse
          cx={cx - 4.8}
          cy={cy - 3.8}
          rx={4.6}
          ry={2.4}
          transform={`rotate(-25 ${cx - 4.8} ${cy - 3.8})`}
          fill={leafDark}
        />
        <ellipse
          cx={cx + 4.8}
          cy={cy - 3.8}
          rx={4.6}
          ry={2.4}
          transform={`rotate(25 ${cx + 4.8} ${cy - 3.8})`}
          fill={leafLight}
        />
        <ellipse
          cx={cx}
          cy={cy - 4.5}
          rx={3.6}
          ry={2.2}
          fill={leafDark}
          opacity={0.9}
        />

        <path
          d={`M ${cx - 1.5} ${cy - 2} Q ${cx - 5.2} ${cy - 8} ${cx - 4.5} ${cy - 12.5}`}
          stroke={leafDark}
          strokeWidth={1.3}
          strokeLinecap="round"
          fill="none"
        />
        <circle cx={cx - 4.5} cy={cy - 13.4} r={2.2} fill={petalAlt} />
        <circle cx={cx - 4.5} cy={cy - 13.4} r={1.0} fill={centerColor} />

        <path
          d={`M ${cx} ${cy - 1} Q ${cx + flip * 1.1} ${cy - 9} ${cx + 0.6} ${cy - 16.5}`}
          stroke={leafDark}
          strokeWidth={1.8}
          strokeLinecap="round"
          fill="none"
        />
        <circle cx={cx - 2.2} cy={cy - 17.5} r={2.3} fill={petalColor} />
        <circle cx={cx + 3.2} cy={cy - 17.5} r={2.3} fill={petalColor} />
        <circle cx={cx + 0.5} cy={cy - 19.8} r={2.3} fill={petalColor} />
        <circle cx={cx + 0.5} cy={cy - 15.2} r={2.3} fill={petalColor} />
        <circle cx={cx + 0.5} cy={cy - 17.5} r={1.6} fill={centerColor} />
      </g>
    );
  }

  if (level === 3) {
    const trunk = biome === 'winter' ? '#475569' : '#78350F';
    const canopyBack =
      biome === 'spring'
        ? '#15803D'
        : biome === 'summer'
          ? '#166534'
          : biome === 'autumn'
            ? '#C2410C'
            : '#115E59';
    const canopyMid =
      biome === 'spring'
        ? '#22C55E'
        : biome === 'summer'
          ? '#16A34A'
          : biome === 'autumn'
            ? '#EA580C'
            : '#0D9488';
    const canopyTop =
      biome === 'spring'
        ? '#86EFAC'
        : biome === 'summer'
          ? '#4ADE80'
          : biome === 'autumn'
            ? '#FBBF24'
            : '#5EEAD4';
    const accentDot =
      biome === 'spring'
        ? '#FBCFE8'
        : biome === 'summer'
          ? '#FDE047'
          : biome === 'autumn'
            ? '#FEF08A'
            : '#F8FAFC';

    return (
      <g
        className={swayClass}
        style={animated ? { animationDelay: swayDelay } : undefined}
      >
        <ellipse
          cx={cx + 0.8}
          cy={cy + 1}
          rx={8.6}
          ry={3.8}
          fill="rgba(15, 23, 42, 0.22)"
        />
        <rect
          x={cx - 1.8}
          y={cy - 11.5}
          width={3.6}
          height={12}
          rx={1.2}
          fill={trunk}
        />
        {biome === 'winter' ? (
          <>
            <polygon
              points={`${cx},${cy - 31} ${cx - 10},${cy - 9} ${cx + 10},${cy - 9}`}
              fill={canopyBack}
            />
            <polygon
              points={`${cx},${cy - 33.5} ${cx - 8},${cy - 15.5} ${cx + 8},${cy - 15.5}`}
              fill={canopyMid}
            />
            <polygon
              points={`${cx},${cy - 35} ${cx - 5.5},${cy - 22} ${cx + 5.5},${cy - 22}`}
              fill={canopyTop}
            />
            <polygon
              points={`${cx},${cy - 35} ${cx - 3.2},${cy - 27} ${cx + 3.2},${cy - 27}`}
              fill={accentDot}
            />
          </>
        ) : (
          <>
            <circle cx={cx - 4.8} cy={cy - 16} r={7.0} fill={canopyBack} />
            <circle cx={cx + 4.8} cy={cy - 15.6} r={6.8} fill={canopyMid} />
            <circle cx={cx} cy={cy - 21.5} r={7.4} fill={canopyMid} />
            <circle
              cx={cx - 1.6}
              cy={cy - 23.6}
              r={4.8}
              fill={canopyTop}
              opacity={0.88}
            />
            <circle cx={cx + 3.8} cy={cy - 18.5} r={1.5} fill={accentDot} />
            <circle cx={cx - 4.2} cy={cy - 17.2} r={1.35} fill={accentDot} />
            <circle cx={cx + 0.5} cy={cy - 24.8} r={1.25} fill={accentDot} />
          </>
        )}
      </g>
    );
  }

  const trunkColor = biome === 'winter' ? '#334155' : '#6B3F1D';
  const trunkHighlight = biome === 'winter' ? '#475569' : '#92400E';
  const backCrown =
    biome === 'spring'
      ? '#BE185D'
      : biome === 'summer'
        ? '#14532D'
        : biome === 'autumn'
          ? '#991B1B'
          : '#0F4C46';
  const midCrown =
    biome === 'spring'
      ? '#EC4899'
      : biome === 'summer'
        ? '#15803D'
        : biome === 'autumn'
          ? '#DC2626'
          : '#0D9488';
  const lightCrown =
    biome === 'spring'
      ? '#F9A8D4'
      : biome === 'summer'
        ? '#22C55E'
        : biome === 'autumn'
          ? '#F59E0B'
          : '#5EEAD4';
  const highlight =
    biome === 'spring'
      ? '#FFF1F2'
      : biome === 'summer'
        ? '#86EFAC'
        : biome === 'autumn'
          ? '#FDE047'
          : '#F8FAFC';

  return (
    <g
      className={swayClass}
      style={animated ? { animationDelay: swayDelay } : undefined}
    >
      <ellipse
        cx={cx + 1.5}
        cy={cy + 1.2}
        rx={11.5}
        ry={4.8}
        fill="rgba(15, 23, 42, 0.25)"
      />
      <circle
        cx={cx - 6.5}
        cy={cy + 0.5}
        r={1.1}
        fill={lightCrown}
        opacity={0.85}
      />
      <circle
        cx={cx + 6.2}
        cy={cy + 0.8}
        r={0.95}
        fill={highlight}
        opacity={0.85}
      />

      <path
        d={`M ${cx - 3.4} ${cy + 0.8} L ${cx - 2.0} ${cy - 20} L ${cx + 2.0} ${cy - 20} L ${cx + 3.4} ${cy + 0.8} Z`}
        fill={trunkColor}
      />
      <path
        d={`M ${cx - 1.2} ${cy + 0.5} L ${cx - 0.8} ${cy - 18}`}
        stroke={trunkHighlight}
        strokeWidth={1.1}
        strokeLinecap="round"
      />
      <path
        d={`M ${cx} ${cy - 14} L ${cx - 5.8} ${cy - 21.5} M ${cx} ${cy - 15.5} L ${cx + 5.8} ${cy - 22}`}
        stroke={trunkColor}
        strokeWidth={2.0}
        strokeLinecap="round"
      />
      {biome === 'winter' ? (
        <>
          <polygon
            points={`${cx},${cy - 44} ${cx - 12.5},${cy - 12} ${cx + 12.5},${cy - 12}`}
            fill={backCrown}
          />
          <polygon
            points={`${cx},${cy - 46.5} ${cx - 10.2},${cy - 20.5} ${cx + 10.2},${cy - 20.5}`}
            fill={midCrown}
          />
          <polygon
            points={`${cx},${cy - 48} ${cx - 7.8},${cy - 29} ${cx + 7.8},${cy - 29}`}
            fill={lightCrown}
          />
          <polygon
            points={`${cx},${cy - 49} ${cx - 4.6},${cy - 37} ${cx + 4.6},${cy - 37}`}
            fill={highlight}
          />
        </>
      ) : (
        <>
          <circle cx={cx - 6.8} cy={cy - 25} r={8.0} fill={backCrown} />
          <circle cx={cx + 6.8} cy={cy - 24.5} r={7.8} fill={backCrown} />
          <circle cx={cx} cy={cy - 32.5} r={9.6} fill={midCrown} />
          <circle cx={cx - 4.8} cy={cy - 29.5} r={7.0} fill={midCrown} />
          <circle
            cx={cx + 4.8}
            cy={cy - 29.8}
            r={6.8}
            fill={lightCrown}
            opacity={0.92}
          />
          <circle cx={cx - 1.8} cy={cy - 36.2} r={6.2} fill={lightCrown} />
          <circle
            cx={cx + 2.0}
            cy={cy - 38.5}
            r={3.4}
            fill={highlight}
            opacity={0.85}
          />
          <circle
            cx={cx - 6.0}
            cy={cy - 30.5}
            r={1.6}
            fill={highlight}
            opacity={0.9}
          />
          <circle
            cx={cx + 6.5}
            cy={cy - 26.5}
            r={1.4}
            fill={highlight}
            opacity={0.85}
          />
        </>
      )}
    </g>
  );
});
