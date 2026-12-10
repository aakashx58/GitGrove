'use client';

import { GitFork, Star } from 'lucide-react';
import type {
  GitHubProfile,
  GitHubRepoSummary,
} from '@/src/domain/garden/entities';
import {
  SurfaceCard,
  SurfaceCardHeader,
} from '@/src/presentation/components/ui/SurfaceCard';

interface RepositoriesPanelProps {
  profile: GitHubProfile;
  repos: GitHubRepoSummary[];
}

export function RepositoriesPanel({ profile, repos }: RepositoriesPanelProps) {
  return (
    <SurfaceCard id="repositories" className="lg:col-span-6 flex flex-col">
      <SurfaceCardHeader
        title="Recently Cultivated Repositories"
        subtitle={`Latest public source repositories by @${profile.login}`}
        right={
          <a
            href={`${profile.htmlUrl}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-medium text-emerald-700 dark:text-emerald-400 hover:underline underline-offset-4 whitespace-nowrap"
          >
            View all
          </a>
        }
      />

      {repos.length === 0 ? (
        <div className="p-8 text-center text-sm text-slate-500 dark:text-[#A1A1AA]">
          No public source repositories available to display.
        </div>
      ) : (
        <ul className="divide-y divide-slate-200 dark:divide-[#262626]">
          {repos.map((repo) => (
            <li key={repo.name}>
              <a
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block px-4 sm:px-6 py-3.5 hover:bg-slate-50 dark:hover:bg-[#1A1A1A] transition-colors focus-visible:outline-none focus-visible:bg-slate-50 dark:focus-visible:bg-[#1A1A1A]"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-1.5 sm:gap-4">
                  <div className="min-w-0 space-y-1">
                    <div className="text-sm font-semibold text-slate-900 dark:text-[#F4F4F5] truncate">
                      {repo.name}
                    </div>
                    {repo.description && (
                      <p className="text-xs text-slate-500 dark:text-[#A1A1AA] line-clamp-1">
                        {repo.description}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-[#A1A1AA] font-mono shrink-0">
                    {repo.language && <span>{repo.language}</span>}
                    <span className="inline-flex items-center gap-1">
                      <Star className="w-3 h-3" aria-hidden="true" />
                      {repo.stars.toLocaleString()}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitFork className="w-3 h-3" aria-hidden="true" />
                      {repo.forks.toLocaleString()}
                    </span>
                  </div>
                </div>
              </a>
            </li>
          ))}
        </ul>
      )}
    </SurfaceCard>
  );
}
