'use client';

import type { BiomeId } from '@/src/domain/garden/entities';

interface LandingWorkflowProps {
  biome: BiomeId;
}

const STEPS = [
  {
    number: '01.',
    title: 'Enter a public GitHub username',
    description:
      'GitGrove fetches the developer profile, public repositories, and exact daily contribution calendar through the server API without requiring sign-in.',
  },
  {
    number: '02.',
    title: 'Explore seasons, views, and years',
    description:
      'Switch between Isometric Garden and Botanical Map views, pick any of four seasonal biomes, and filter across past calendar years.',
  },
  {
    number: '03.',
    title: 'Inspect commits and export PNG',
    description:
      'Hover or select any plot to view exact commit totals, review monthly bloom cadence, and save a high-resolution PNG poster.',
  },
];

export function LandingWorkflow({ biome }: LandingWorkflowProps) {
  return (
    <section id="how-it-works" className="space-y-6 sm:space-y-8">
      <div className="space-y-1.5">
        <h2
          className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-[#F4F4F5]"
          style={{ textWrap: 'balance' }}
        >
          From commit graph to garden in three steps
        </h2>
        <p className="text-sm text-slate-600 dark:text-[#A1A1AA] max-w-2xl">
          No authentication tokens or setup screens required to visualize any
          public profile.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
        {STEPS.map((step) => (
          <div
            key={step.number}
            className="pt-5 border-t border-slate-200 dark:border-[#262626] space-y-2"
          >
            <div className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              {step.number}
            </div>
            <h3 className="font-display text-base sm:text-lg font-semibold text-slate-900 dark:text-[#F4F4F5]">
              {step.title}
            </h3>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-[#A1A1AA]">
              {step.description}
            </p>
          </div>
        ))}
      </div>

      <div className="pt-6 border-t border-slate-200 dark:border-[#262626] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-0.5">
          <div className="font-display text-lg font-semibold text-slate-900 dark:text-[#F4F4F5]">
            Ready to inspect your own contribution year?
          </div>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-[#A1A1AA]">
            Open the full workspace to load any GitHub username, inspect plots,
            and export your garden.
          </p>
        </div>
      </div>
    </section>
  );
}
