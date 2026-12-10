'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Moon, Sun } from 'lucide-react';
import { Button } from '@/src/presentation/components/ui/Button';

interface LandingHeaderProps {
  headerHidden: boolean;
  isDark: boolean;
  onToggleTheme: () => void;
}

export function LandingHeader({
  headerHidden,
  isDark,
  onToggleTheme,
}: LandingHeaderProps) {
  return (
    <header
      className={`sticky top-0 z-30 border-b border-slate-200 dark:border-[#262626] bg-[#F8FAFC]/95 dark:bg-black/90 backdrop-blur-sm transition-transform duration-200 ease-out motion-reduce:transition-none ${
        headerHidden ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand logo + wordmark */}
        <Link
          href="#top"
          className="inline-flex items-center gap-2 sm:gap-2.5 font-display text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-[#F4F4F5] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 rounded"
        >
          <Image
            src="/assets/aistudio/logo_96c0cd03.png"
            alt="GitGrove logo"
            width={34}
            height={34}
            priority
            referrerPolicy="no-referrer"
            className="w-7 h-7 sm:w-8 sm:h-8 object-contain shrink-0"
          />
          <span>GitGrove</span>
        </Link>

        {/* Zone 2: Clean single-line text nav links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-[#A1A1AA]">
          <a
            href="#features"
            className="hover:text-slate-900 dark:hover:text-[#F4F4F5] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Features
          </a>
          <a
            href="#biomes"
            className="hover:text-slate-900 dark:hover:text-[#F4F4F5] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Biomes
          </a>
          <a
            href="#how-it-works"
            className="hover:text-slate-900 dark:hover:text-[#F4F4F5] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            How It Works
          </a>
          <Link
            href="/garden"
            className="hover:text-slate-900 dark:hover:text-[#F4F4F5] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Product
          </Link>
        </nav>

        {/* Zone 3: Primary CTA + theme toggle */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <Link
            href="/garden"
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-emerald-700/90 dark:border-emerald-500/40 bg-gradient-to-b from-emerald-600 to-emerald-700 text-white shadow-[0_1px_2px_rgba(6,78,59,0.22),inset_0_1px_0_rgba(255,255,255,0.22)] hover:from-emerald-500 hover:to-emerald-700 dark:hover:from-emerald-500 dark:hover:to-emerald-600 hover:shadow-[0_6px_14px_-3px_rgba(5,150,105,0.35),inset_0_1px_0_rgba(255,255,255,0.28)] active:translate-y-px transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-black"
          >
            <span>Open Garden</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </Link>

          <Button
            variant="secondary"
            size="icon"
            onClick={onToggleTheme}
            aria-label={
              isDark ? 'Switch to light theme' : 'Switch to dark theme'
            }
            title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {isDark ? (
              <Sun className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4" aria-hidden="true" />
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
