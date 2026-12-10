'use client';

import Image from 'next/image';
import { ArrowUpRight, Calendar } from 'lucide-react';
import type { GardenPayload } from '@/src/domain/garden/entities';
import { formatGardenDate } from '@/src/domain/garden/metrics';
import { SurfaceCard } from '@/src/presentation/components/ui/SurfaceCard';

interface GardenProfileBannerProps {
  garden: GardenPayload;
  selectedYear: string;
  loading: boolean;
  onYearChange: (year: string) => void;
}

export function GardenProfileBanner({
  garden,
  selectedYear,
  loading,
  onYearChange,
}: GardenProfileBannerProps) {
  return (
    <SurfaceCard>
      <div className="p-4 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6 border-b border-slate-200 dark:border-[#262626]">
        <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
          <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-lg overflow-hidden border border-slate-200 dark:border-[#2E2E2E] bg-slate-100 dark:bg-[#1E1E1E] shrink-0">
            <Image
              src={garden.profile.avatarUrl}
              alt={`${garden.profile.name} GitHub avatar`}
              fill
              sizes="56px"
              referrerPolicy="no-referrer"
              className="object-cover"
            />
          </div>
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
              <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 dark:text-[#F4F4F5] truncate">
                {garden.profile.name}
              </h2>
              <a
                href={garden.profile.htmlUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-xs text-slate-500 dark:text-[#A1A1AA] hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
              >
                <span>@{garden.profile.login}</span>
                <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
            {garden.profile.bio && (
              <p className="text-xs sm:text-sm text-slate-600 dark:text-[#D4D4D8] line-clamp-1">
                {garden.profile.bio}
              </p>
            )}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-[#A1A1AA]">
              <span className="font-mono">
                {garden.profile.publicRepos.toLocaleString()} public repos
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">
                {garden.profile.followers.toLocaleString()} followers
              </span>
              {garden.profile.location && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{garden.profile.location}</span>
                </>
              )}
              {garden.profile.company && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{garden.profile.company}</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Year Selector */}
        <div className="flex items-center gap-1.5 shrink-0 self-start md:self-auto">
          <Calendar
            className="w-3.5 h-3.5 text-slate-400 dark:text-[#A1A1AA]"
            aria-hidden="true"
          />
          <label htmlFor="garden-year-select" className="sr-only">
            Contribution year
          </label>
          <select
            id="garden-year-select"
            value={selectedYear}
            onChange={(e) => onYearChange(e.target.value)}
            disabled={loading}
            className="h-9 px-3 text-xs font-medium rounded-lg border border-slate-200 dark:border-[#2E2E2E] bg-slate-50 dark:bg-[#1C1C1C] text-slate-800 dark:text-[#F4F4F5] focus:outline-none focus:ring-2 focus:ring-emerald-600 dark:focus:ring-emerald-500"
          >
            <option value="last">Last 12 Months</option>
            {garden.availableYears.map((yr) => (
              <option key={yr} value={String(yr)}>
                {yr}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* 4-Column Quantitative KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 [&>*]:border-slate-200 dark:[&>*]:border-[#262626] [&>*:nth-child(odd)]:border-r [&>*:nth-child(-n+2)]:border-b lg:[&>*:nth-child(odd)]:border-r-0 lg:[&>*:nth-child(-n+2)]:border-b-0 lg:divide-x divide-slate-200 dark:divide-[#262626] dark:bg-[#0A0A0A]">
        <div className="p-4 sm:p-5 space-y-1">
          <div className="text-xs font-medium text-slate-500 dark:text-[#A1A1AA]">
            Total Contributions
          </div>
          <div className="font-mono text-xl sm:text-2xl font-bold text-slate-900 dark:text-[#F4F4F5]">
            {garden.stats.totalContributions.toLocaleString()}
          </div>
          <div className="text-[11px] sm:text-xs text-slate-500 dark:text-[#737373]">
            {garden.year === 'last'
              ? 'Past 365 days'
              : `Calendar year ${garden.year}`}
          </div>
        </div>

        <div className="p-4 sm:p-5 space-y-1">
          <div className="text-xs font-medium text-slate-500 dark:text-[#A1A1AA]">
            Active Growing Days
          </div>
          <div className="font-mono text-xl sm:text-2xl font-bold text-slate-900 dark:text-[#F4F4F5]">
            {garden.stats.activeDays}
            <span className="text-xs sm:text-sm font-normal text-slate-400 dark:text-[#737373]">
              {' '}
              / {garden.stats.totalDays}
            </span>
          </div>
          <div className="text-[11px] sm:text-xs text-slate-500 dark:text-[#737373]">
            Avg {garden.stats.averagePerActiveDay} commits per active day
          </div>
        </div>

        <div className="p-4 sm:p-5 space-y-1">
          <div className="text-xs font-medium text-slate-500 dark:text-[#A1A1AA]">
            Longest Streak
          </div>
          <div className="font-mono text-xl sm:text-2xl font-bold text-slate-900 dark:text-[#F4F4F5]">
            {garden.stats.longestStreak} days
          </div>
          <div className="text-[11px] sm:text-xs text-slate-500 dark:text-[#737373]">
            Current streak:{' '}
            <span className="font-mono">{garden.stats.currentStreak}d</span>
          </div>
        </div>

        <div className="p-4 sm:p-5 space-y-1">
          <div className="text-xs font-medium text-slate-500 dark:text-[#A1A1AA]">
            Peak Harvest Day
          </div>
          <div className="font-mono text-xl sm:text-2xl font-bold text-emerald-700 dark:text-emerald-400">
            {garden.stats.peakDay ? garden.stats.peakDay.count : 0} commits
          </div>
          <div className="text-[11px] sm:text-xs text-slate-500 dark:text-[#737373] truncate">
            {garden.stats.peakDay
              ? `${formatGardenDate(garden.stats.peakDay.date)} · Most active on ${garden.stats.dominantWeekday}s`
              : 'No activity recorded'}
          </div>
        </div>
      </div>
    </SurfaceCard>
  );
}
