'use client';

import { motion } from 'motion/react';
import { AlertCircle, X } from 'lucide-react';
import { Button } from '@/src/presentation/components/ui/Button';
import type { BiomeId } from '@/src/domain/garden/entities';
import { useGardenController } from '@/src/presentation/controllers/useGardenController';
import {
  GardenEmptyState,
  GardenLoadingSkeleton,
} from '@/src/presentation/views/garden/GardenEmptyState';
import { GardenFooter } from '@/src/presentation/views/garden/GardenFooter';
import { GardenHeader } from '@/src/presentation/views/garden/GardenHeader';
import { GardenProfileBanner } from '@/src/presentation/views/garden/GardenProfileBanner';
import { GardenSearchHero } from '@/src/presentation/views/garden/GardenSearchHero';
import { GardenWorkspace } from '@/src/presentation/views/garden/GardenWorkspace';
import { MonthlyCadencePanel } from '@/src/presentation/views/garden/MonthlyCadencePanel';
import { RepositoriesPanel } from '@/src/presentation/views/garden/RepositoriesPanel';

interface GitGroveViewProps {
  initialUsername?: string;
  initialBiome?: BiomeId;
}

export function GitGroveView({
  initialUsername,
  initialBiome,
}: GitGroveViewProps = {}) {
  const ctrl = useGardenController({ initialUsername, initialBiome });

  return (
    <div className="min-h-screen flex flex-col">
      <GardenHeader
        headerHidden={ctrl.headerHidden}
        canExport={Boolean(ctrl.garden) && !ctrl.loading}
        exporting={ctrl.exporting}
        isDark={ctrl.isDark}
        onExport={ctrl.handleExport}
        onToggleTheme={ctrl.toggleTheme}
      />

      <main
        id="top"
        className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 md:py-10 space-y-6 sm:space-y-8 md:space-y-10"
      >
        <GardenSearchHero
          usernameInput={ctrl.usernameInput}
          activeUsername={ctrl.activeUsername}
          recentUsers={ctrl.recentUsers}
          loading={ctrl.loading}
          fieldError={ctrl.fieldError}
          inputRef={ctrl.inputRef}
          onUsernameChange={ctrl.handleUsernameChange}
          onSubmit={ctrl.handleSearchSubmit}
          onSelectRecent={ctrl.handleSelectProfile}
        />

        {ctrl.error && (
          <div
            role="alert"
            className="p-4 rounded-lg border border-red-200 dark:border-red-500/35 bg-red-50/80 dark:bg-red-950/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle
                className="w-4 h-4 text-red-600 dark:text-red-400 mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <div className="space-y-0.5">
                <p className="text-sm font-semibold text-red-900 dark:text-[#F4F4F5]">
                  Could not load GitHub garden
                </p>
                <p className="text-sm text-red-700 dark:text-red-300">
                  {ctrl.error}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {ctrl.errorRetryable && (
                <Button
                  variant="dangerGhost"
                  size="sm"
                  onClick={ctrl.retryLoad}
                >
                  Retry
                </Button>
              )}
              <button
                type="button"
                onClick={ctrl.dismissError}
                aria-label="Dismiss error"
                className="p-1.5 rounded-md text-red-700 dark:text-red-300 hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {ctrl.loading && !ctrl.garden && <GardenLoadingSkeleton />}

        {!ctrl.loading && !ctrl.garden && (
          <GardenEmptyState
            biome={ctrl.biome}
            currentBiome={ctrl.currentBiome}
            isDark={ctrl.isDark}
            onFocusSearch={() => ctrl.inputRef.current?.focus()}
          />
        )}

        {ctrl.garden && (
          <motion.div
            key={`${ctrl.garden.profile.login}-${ctrl.garden.year}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-6 sm:space-y-8 md:space-y-10"
          >
            <GardenProfileBanner
              garden={ctrl.garden}
              selectedYear={ctrl.selectedYear}
              loading={ctrl.loading}
              onYearChange={ctrl.handleYearChange}
            />

            <GardenWorkspace
              garden={ctrl.garden}
              biome={ctrl.biome}
              currentBiome={ctrl.currentBiome}
              viewMode={ctrl.viewMode}
              isDark={ctrl.isDark}
              inspectedDay={ctrl.inspectedDay}
              svgRef={ctrl.svgRef}
              onSelectViewMode={ctrl.setViewMode}
              onSelectBiome={ctrl.setBiome}
              onSelectDay={ctrl.setSelectedDay}
            />

            <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
              <MonthlyCadencePanel
                dominantWeekday={ctrl.garden.stats.dominantWeekday}
                currentBiome={ctrl.currentBiome}
                isDark={ctrl.isDark}
                summary={ctrl.monthlySummary}
                inspectedMonth={ctrl.inspectedMonth}
                onHoverMonth={ctrl.setHoveredMonthKey}
              />

              <RepositoriesPanel
                profile={ctrl.garden.profile}
                repos={ctrl.garden.repos}
              />
            </section>
          </motion.div>
        )}
      </main>

      <GardenFooter
        biome={ctrl.biome}
        hasGarden={Boolean(ctrl.garden)}
        onFocusSearch={ctrl.scrollToUsernameInput}
        onSelectBiome={ctrl.selectBiomeAndScroll}
      />
    </div>
  );
}
