'use client';

import Image from 'next/image';
import { ArrowUp, Sprout } from 'lucide-react';
import { BIOME_LIST } from '@/src/domain/garden/constants';
import type { BiomeId } from '@/src/domain/garden/entities';
import { Button } from '@/src/presentation/components/ui/Button';

interface GardenFooterProps {
  biome: BiomeId;
  hasGarden: boolean;
  onFocusSearch: () => void;
  onSelectBiome: (biome: BiomeId) => void;
}

export function GardenFooter({
  biome,
  hasGarden,
  onFocusSearch,
  onSelectBiome,
}: GardenFooterProps) {
  return (
    <footer className="relative mt-10 sm:mt-14 overflow-hidden bg-[#F8FAFC] dark:bg-black">
      {/* Full-bleed scenic four-season botanical valley backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none select-none"
      >
        <Image
          src="/assets/footer-meadow.jpg"
          alt=""
          fill
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="object-cover object-bottom opacity-95 dark:opacity-55"
        />
        <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#F8FAFC] via-[#F8FAFC]/75 to-transparent dark:from-black dark:via-black/80 dark:to-transparent" />
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#F8FAFC] to-transparent dark:from-black dark:to-transparent hidden lg:block" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#F8FAFC] to-transparent dark:from-black dark:to-transparent hidden lg:block" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#F8FAFC]/85 via-[#F8FAFC]/30 to-transparent dark:from-black/90 dark:via-black/45 dark:to-transparent" />
      </div>

      {/* Centered floating frosted-glass cards */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 pt-10 pb-20 sm:pt-14 sm:pb-28">
        <div className="max-w-[540px] mx-auto space-y-3">
          <div className="rounded-2xl border border-white/85 dark:border-white/15 bg-white/82 dark:bg-[#121212]/85 backdrop-blur-md p-5 sm:p-7 text-center shadow-[0_14px_38px_-12px_rgba(15,23,42,0.16)] dark:shadow-[0_14px_38px_-12px_rgba(0,0,0,0.85)]">
            <div className="w-12 h-12 mx-auto mb-3.5 rounded-xl border border-slate-200/80 dark:border-[#2A2A2A] bg-white/95 dark:bg-[#1A1A1A] p-1.5 flex items-center justify-center shadow-xs">
              <Image
                src="/assets/aistudio/logo_96c0cd03.png"
                alt="GitGrove emblem"
                width={40}
                height={40}
                referrerPolicy="no-referrer"
                className="w-9 h-9 object-contain"
              />
            </div>

            <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-[#F4F4F5]">
              Cultivate your GitHub garden
            </h3>
            <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-slate-600 dark:text-[#A1A1AA] max-w-md mx-auto">
              Visualize any public developer&apos;s daily commit calendar across
              four seasons and exportable isometric plots.
            </p>

            <Button
              variant="obsidian"
              size="lg"
              onClick={onFocusSearch}
              className="mt-5 w-full"
            >
              <Sprout className="w-4 h-4" aria-hidden="true" />
              <span>
                {hasGarden ? 'Search Another Username' : 'Load a GitHub Garden'}
              </span>
            </Button>
          </div>

          <div className="rounded-2xl border border-white/85 dark:border-white/15 bg-white/82 dark:bg-[#121212]/85 backdrop-blur-md px-4 sm:px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 shadow-[0_10px_28px_-12px_rgba(15,23,42,0.14)] dark:shadow-[0_10px_28px_-12px_rgba(0,0,0,0.8)]">
            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-[#F4F4F5]">
                Explore seasonal biomes
              </div>
              <div className="text-[11px] sm:text-xs text-slate-600 dark:text-[#A1A1AA]">
                Switch seasons or jump back up anytime.
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 shrink-0">
              {BIOME_LIST.map((b) => {
                const isActive = biome === b.id;
                return (
                  <button
                    key={b.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => onSelectBiome(b.id)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 ${
                      isActive
                        ? 'border-slate-300 dark:border-[#404040] bg-white dark:bg-[#222222] text-slate-900 dark:text-[#F4F4F5] shadow-2xs'
                        : 'border-slate-200/80 dark:border-[#2A2A2A] bg-white/75 dark:bg-[#181818]/90 text-slate-700 dark:text-[#A1A1AA] hover:bg-white dark:hover:bg-[#222222] hover:text-slate-900 dark:hover:text-[#F4F4F5]'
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
          </div>
        </div>
      </div>

      {/* Bottom Attribution Line */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-4 sm:px-6 pb-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-medium text-slate-700 dark:text-[#A1A1AA]">
        <span>GitGrove · Live public GitHub contribution garden</span>
        <a
          href="#top"
          className="inline-flex items-center gap-1 hover:text-slate-950 dark:hover:text-[#F4F4F5] transition-colors"
        >
          <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Back to top</span>
        </a>
      </div>
    </footer>
  );
}
