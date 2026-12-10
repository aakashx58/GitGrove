'use client';

import React from 'react';
import { AlertCircle, Search, Sprout } from 'lucide-react';
import { Button } from '@/src/presentation/components/ui/Button';

interface GardenSearchHeroProps {
  usernameInput: string;
  activeUsername: string;
  recentUsers: string[];
  loading: boolean;
  fieldError: string | null;
  inputRef: React.RefObject<HTMLInputElement | null>;
  onUsernameChange: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  onSelectRecent: (login: string) => void;
}

export function GardenSearchHero({
  usernameInput,
  activeUsername,
  recentUsers,
  loading,
  fieldError,
  inputRef,
  onUsernameChange,
  onSubmit,
  onSelectRecent,
}: GardenSearchHeroProps) {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end border-b border-slate-200 dark:border-[#262626] pb-6 sm:pb-8">
      <div className="lg:col-span-6 space-y-2.5 sm:space-y-3">
        <h1
          className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-slate-900 dark:text-[#F4F4F5]"
          style={{ textWrap: 'balance' }}
        >
          Your GitHub commits, grown into a living garden.
        </h1>
        <p className="text-sm sm:text-[15px] leading-relaxed text-slate-600 dark:text-[#A1A1AA] max-w-xl">
          Enter any GitHub username to fetch their real daily contribution
          calendar and watch every commit sprout across seasons, biomes, and
          terraced isometric plots.
        </p>
      </div>

      <div className="lg:col-span-6 space-y-3">
        <form onSubmit={onSubmit} noValidate className="space-y-2">
          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-slate-400 dark:text-[#737373] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="github-username-input" className="sr-only">
                GitHub username
              </label>
              <input
                ref={inputRef}
                id="github-username-input"
                type="text"
                required
                aria-required="true"
                aria-invalid={Boolean(fieldError)}
                aria-describedby={
                  fieldError ? 'github-username-error' : undefined
                }
                value={usernameInput}
                onChange={(e) => onUsernameChange(e.target.value)}
                placeholder="Enter GitHub username"
                autoComplete="off"
                spellCheck={false}
                className={`w-full h-11 pl-10 pr-4 text-sm rounded-lg border bg-white dark:bg-[#141414] text-slate-900 dark:text-[#F4F4F5] placeholder:text-slate-400 dark:placeholder:text-[#737373] focus:outline-none focus:ring-2 focus:border-transparent ${
                  fieldError
                    ? 'border-red-500 dark:border-red-500 focus:ring-red-500 dark:focus:ring-red-500'
                    : 'border-slate-300 dark:border-[#2A2A2A] focus:ring-emerald-600 dark:focus:ring-emerald-500'
                }`}
              />
            </div>
            <Button
              type="submit"
              variant="primary"
              size="md"
              disabled={loading}
            >
              <Sprout className="w-4 h-4" aria-hidden="true" />
              <span>{loading ? 'Loading...' : 'Load Garden'}</span>
            </Button>
          </div>

          {fieldError && (
            <p
              id="github-username-error"
              role="alert"
              className="flex items-center gap-1.5 text-xs font-medium text-red-600 dark:text-red-400"
            >
              <AlertCircle
                className="w-3.5 h-3.5 shrink-0"
                aria-hidden="true"
              />
              <span>{fieldError}</span>
            </p>
          )}
        </form>

        {/* Recent usernames as clean unboxed text links */}
        {recentUsers.length > 0 && (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-slate-500 dark:text-[#A1A1AA]">
            <span>Recent:</span>
            {recentUsers.map((recent, idx) => (
              <React.Fragment key={recent}>
                {idx > 0 && <span aria-hidden="true">·</span>}
                <button
                  type="button"
                  onClick={() => onSelectRecent(recent)}
                  className={`font-mono hover:text-emerald-700 dark:hover:text-emerald-400 hover:underline underline-offset-4 transition-colors whitespace-nowrap ${
                    activeUsername.toLowerCase() === recent.toLowerCase()
                      ? 'text-emerald-700 dark:text-emerald-400 font-semibold'
                      : ''
                  }`}
                >
                  @{recent}
                </button>
              </React.Fragment>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
