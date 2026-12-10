'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Download, Moon, Sun } from 'lucide-react';
import { Button } from '@/src/presentation/components/ui/Button';

interface GardenHeaderProps {
  headerHidden: boolean;
  canExport: boolean;
  exporting: boolean;
  isDark: boolean;
  onExport: () => void;
  onToggleTheme: () => void;
}

export function GardenHeader({
  headerHidden,
  canExport,
  exporting,
  isDark,
  onExport,
  onToggleTheme,
}: GardenHeaderProps) {
  return (
    <header
      className={`sticky top-0 z-30 border-b border-slate-200 dark:border-[#262626] bg-[#F8FAFC]/95 dark:bg-black/90 backdrop-blur-sm transition-transform duration-200 ease-out motion-reduce:transition-none ${
        headerHidden ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand logo + wordmark linking back to landing page */}
        <Link
          href="/"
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
          <Link
            href="/"
            className="hover:text-slate-900 dark:hover:text-[#F4F4F5] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Overview
          </Link>
          <a
            href="#garden-plot"
            className="hover:text-slate-900 dark:hover:text-[#F4F4F5] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Garden Plot
          </a>
          <a
            href="#monthly-growth"
            className="hover:text-slate-900 dark:hover:text-[#F4F4F5] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Monthly Growth
          </a>
          <a
            href="#repositories"
            className="hover:text-slate-900 dark:hover:text-[#F4F4F5] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Repositories
          </a>
        </nav>

        {/* Zone 3: Primary export action + theme toggle */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <Button
            variant="primary"
            size="sm"
            onClick={onExport}
            disabled={!canExport || exporting}
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{exporting ? 'Exporting...' : 'Export PNG'}</span>
          </Button>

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
