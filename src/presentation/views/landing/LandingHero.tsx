'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AlertCircle, Search, Sprout } from 'lucide-react';
import type { BiomeId } from '@/src/domain/garden/entities';
import { validateGitHubUsername } from '@/src/domain/garden/validation';
import { Button } from '@/src/presentation/components/ui/Button';
import { SurfaceCard } from '@/src/presentation/components/ui/SurfaceCard';
import { LandingGardenShowcase } from '@/src/presentation/views/landing/LandingGardenShowcase';

const SAMPLE_PROFILES = ['torvalds', 'gaearon', 'sindresorhus'] as const;

interface LandingHeroProps {
  biome: BiomeId;
  isDark: boolean;
  onSelectBiome: (biome: BiomeId) => void;
}

export function LandingHero({ biome, isDark, onSelectBiome }: LandingHeroProps) {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [error, setError] = useState<string | null>(null);

  const navigateToProduct = (login: string) => {
    router.push(`/garden?username=${encodeURIComponent(login)}&biome=${encodeURIComponent(biome)}`);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateGitHubUsername(username);
    if (!check.ok) {
      setError(check.error || 'Please enter a valid GitHub username.');
      return;
    }
    setError(null);
    navigateToProduct(check.value);
  };

  return (
    <section className="space-y-8 sm:space-y-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        {/* Left: Editorial Proposition & Instant Launch Form */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-7">
          <div className="space-y-4">
            <p className="text-xs sm:text-sm font-medium text-emerald-700 dark:text-emerald-400">
              GitHub Contribution Visualizer · Four Seasonal Biomes
            </p>
            <h1
              className="font-display text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-tight leading-[1.08] text-slate-900 dark:text-[#F4F4F5]"
              style={{ textWrap: 'balance' }}
            >
              Turn your commit history into a living garden.
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-[#A1A1AA] max-w-xl">
              Enter any public GitHub username to map daily commits onto terraced isometric plots,
              track yearly streaks and monthly cadence, and export crisp PNG snapshots.
            </p>
          </div>

          <div className="space-y-4">
            <form onSubmit={handleSubmit} noValidate className="space-y-2">
              <div className="flex flex-col sm:flex-row gap-2.5">
                <div className="relative flex-1">
                  <Search
                    className="w-4 h-4 text-slate-400 dark:text-[#737373] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <label htmlFor="landing-username-input" className="sr-only">
                    GitHub username
                  </label>
                  <input
                    id="landing-username-input"
                    type="text"
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="Enter GitHub username"
                    autoComplete="off"
                    spellCheck={false}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? 'landing-username-error' : undefined}
                    className={`w-full h-11 pl-10 pr-4 text-sm rounded-lg border bg-white dark:bg-[#141414] text-slate-900 dark:text-[#F4F4F5] placeholder:text-slate-400 dark:placeholder:text-[#737373] focus:outline-none focus:ring-2 focus:border-transparent ${
                      error
                        ? 'border-red-500 dark:border-red-500 focus:ring-red-500'
                        : 'border-slate-300 dark:border-[#2A2A2A] focus:ring-emerald-600 dark:focus:ring-emerald-500'
                    }`}
                  />
                </div>
                <Button type="submit" variant="primary" size="md">
                  <Sprout className="w-4 h-4" aria-hidden="true" />
                  <span>Grow Garden</span>
                </Button>
              </div>

              {error && (
                <p
                  id="landing-username-error"
                  role="alert"
                  className="flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400"
                >
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </p>
              )}
            </form>

            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 dark:text-[#A1A1AA]">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <span>Try a profile:</span>
                {SAMPLE_PROFILES.map((sample, idx) => (
                  <React.Fragment key={sample}>
                    {idx > 0 && <span aria-hidden="true">·</span>}
                    <button
                      type="button"
                      onClick={() => navigateToProduct(sample)}
                      className="font-mono hover:text-emerald-700 dark:hover:text-emerald-400 hover:underline underline-offset-4 transition-colors"
                    >
                      @{sample}
                    </button>
                  </React.Fragment>
                ))}
              </div>

            </div>
          </div>
        </div>

        {/* Right: Live Interactive Isometric Preview */}
        <div className="lg:col-span-6">
          <LandingGardenShowcase biome={biome} isDark={isDark} onSelectBiome={onSelectBiome} />
        </div>
      </div>

      {/* Full-Width 4-Column Quantitative Product Spec Strip */}
      <SurfaceCard>
        <div className="grid grid-cols-2 lg:grid-cols-4 [&>*]:border-slate-200 dark:[&>*]:border-[#262626] [&>*:nth-child(odd)]:border-r [&>*:nth-child(-n+2)]:border-b lg:[&>*:nth-child(odd)]:border-r-0 lg:[&>*:nth-child(-n+2)]:border-b-0 lg:divide-x divide-slate-200 dark:divide-[#262626] dark:bg-[#0A0A0A]">
          <div className="p-4 sm:p-5 space-y-1">
            <div className="text-xs font-medium text-slate-500 dark:text-[#A1A1AA]">
              Daily Resolution
            </div>
            <div className="font-mono text-xl sm:text-2xl font-bold text-slate-900 dark:text-[#F4F4F5]">
              365+ Plots
            </div>
            <div className="text-[11px] sm:text-xs text-slate-500 dark:text-[#737373]">
              Full rolling year or any calendar year
            </div>
          </div>

          <div className="p-4 sm:p-5 space-y-1">
            <div className="text-xs font-medium text-slate-500 dark:text-[#A1A1AA]">
              Seasonal Palettes
            </div>
            <div className="font-mono text-xl sm:text-2xl font-bold text-slate-900 dark:text-[#F4F4F5]">
              4 Biomes
            </div>
            <div className="text-[11px] sm:text-xs text-slate-500 dark:text-[#737373]">
              Spring, Summer, Autumn, Winter
            </div>
          </div>

          <div className="p-4 sm:p-5 space-y-1">
            <div className="text-xs font-medium text-slate-500 dark:text-[#A1A1AA]">
              Botanical Mapping
            </div>
            <div className="font-mono text-xl sm:text-2xl font-bold text-slate-900 dark:text-[#F4F4F5]">
              5 Stages
            </div>
            <div className="text-[11px] sm:text-xs text-slate-500 dark:text-[#737373]">
              Deterministic flora for levels 0–4
            </div>
          </div>

          <div className="p-4 sm:p-5 space-y-1">
            <div className="text-xs font-medium text-slate-500 dark:text-[#A1A1AA]">
              Snapshot Output
            </div>
            <div className="font-mono text-xl sm:text-2xl font-bold text-emerald-700 dark:text-emerald-400">
              2x PNG
            </div>
            <div className="text-[11px] sm:text-xs text-slate-500 dark:text-[#737373]">
              High-DPI poster export with stats
            </div>
          </div>
        </div>
      </SurfaceCard>
    </section>
  );
}
