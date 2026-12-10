import {
  GardenRepositoryError,
  type IGardenRepository,
} from '@/src/application/garden/ports';
import type {
  ContributionLevel,
  GitHubProfile,
  GitHubRepoSummary,
  RawContributionDay,
} from '@/src/domain/garden/entities';
import { parseGitHubContributionsHtml } from '@/src/infrastructure/github/github-contributions.parser';

function getGitHubHeaders(): HeadersInit {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github.v3+json',
    'User-Agent': 'GitGrove-Contribution-Garden',
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  return headers;
}

export class GitHubGardenRepository implements IGardenRepository {
  async fetchProfileAndRepos(username: string): Promise<{
    profile: GitHubProfile;
    repos: GitHubRepoSummary[];
  }> {
    const headers = getGitHubHeaders();
    const userRes = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}`,
      {
        headers,
        next: { revalidate: 900 },
      }
    );

    if (userRes.status === 404) {
      throw new GardenRepositoryError(
        `GitHub user "${username}" was not found.`,
        404
      );
    }

    if (userRes.ok) {
      const u = await userRes.json();
      let repos: GitHubRepoSummary[] = [];

      try {
        const reposRes = await fetch(
          `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=pushed&per_page=8`,
          { headers, next: { revalidate: 900 } }
        );
        if (reposRes.ok) {
          const rawRepos = await reposRes.json();
          if (Array.isArray(rawRepos)) {
            repos = rawRepos
              .filter((r) => !r.fork)
              .slice(0, 6)
              .map((r) => ({
                name: r.name,
                description: r.description ?? null,
                language: r.language ?? null,
                stars: Number(r.stargazers_count) || 0,
                forks: Number(r.forks_count) || 0,
                updatedAt: r.pushed_at || r.updated_at,
                url: r.html_url,
              }));
          }
        }
      } catch {
        // Repositories are optional enrichment
      }

      return {
        profile: {
          login: u.login,
          name: u.name || u.login,
          avatarUrl: u.avatar_url,
          bio: u.bio ?? null,
          company: u.company ?? null,
          location: u.location ?? null,
          blog: u.blog ? String(u.blog) : null,
          followers: Number(u.followers) || 0,
          following: Number(u.following) || 0,
          publicRepos: Number(u.public_repos) || 0,
          createdAt: u.created_at,
          htmlUrl: u.html_url,
        },
        repos,
      };
    }

    // Fallback if GitHub REST API is temporarily rate-limited
    const profileHtmlRes = await fetch(
      `https://github.com/${encodeURIComponent(username)}`,
      {
        headers: { 'User-Agent': 'GitGrove-Contribution-Garden' },
        next: { revalidate: 900 },
      }
    );

    if (profileHtmlRes.status === 404) {
      throw new GardenRepositoryError(
        `GitHub user "${username}" was not found.`,
        404
      );
    }

    if (!profileHtmlRes.ok) {
      throw new GardenRepositoryError(
        'GitHub API rate limit reached. Please try again shortly.',
        502
      );
    }

    const html = await profileHtmlRes.text();
    const titleMatch = html.match(
      /<meta\s+property="og:title"\s+content="([^"]+)"/i
    );
    const avatarMatch = html.match(
      /<meta\s+property="og:image"\s+content="([^"]+)"/i
    );
    const descMatch = html.match(
      /<meta\s+name="description"\s+content="([^"]+)"/i
    );

    const rawTitle = titleMatch ? titleMatch[1] : username;
    const cleanName =
      rawTitle.replace(/\s*\(.*?\)\s*.*$/, '').trim() || username;

    return {
      profile: {
        login: username,
        name: cleanName,
        avatarUrl: avatarMatch
          ? avatarMatch[1]
          : `https://github.com/${encodeURIComponent(username)}.png`,
        bio: descMatch ? descMatch[1] : null,
        company: null,
        location: null,
        blog: null,
        followers: 0,
        following: 0,
        publicRepos: 0,
        createdAt: '2016-01-01T00:00:00Z',
        htmlUrl: `https://github.com/${encodeURIComponent(username)}`,
      },
      repos: [],
    };
  }

  async fetchContributionDays(
    username: string,
    year: string
  ): Promise<RawContributionDay[]> {
    const isSpecificYear = /^\d{4}$/.test(year);
    const query = isSpecificYear ? `?from=${year}-01-01&to=${year}-12-31` : '';
    const ghUrl = `https://github.com/users/${encodeURIComponent(username)}/contributions${query}`;

    try {
      const res = await fetch(ghUrl, {
        headers: {
          'User-Agent': 'GitGrove-Contribution-Garden',
          Accept: 'text/html',
        },
        next: { revalidate: 900 },
      });

      if (res.ok) {
        const html = await res.text();
        const parsed = parseGitHubContributionsHtml(html);
        if (parsed.length > 0) {
          return parsed;
        }
      }
    } catch {
      // Fall through to secondary public contribution API
    }

    const fallbackQuery = isSpecificYear ? year : 'last';
    const fallbackRes = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=${encodeURIComponent(fallbackQuery)}`,
      { next: { revalidate: 900 } }
    );

    if (!fallbackRes.ok) {
      throw new GardenRepositoryError(
        'Could not retrieve contribution calendar from GitHub.',
        502
      );
    }

    const fallbackJson = (await fallbackRes.json()) as {
      contributions?: Array<{ date: string; count: number; level: number }>;
    };

    if (
      !Array.isArray(fallbackJson.contributions) ||
      fallbackJson.contributions.length === 0
    ) {
      throw new GardenRepositoryError(
        'No contribution history found for this user.',
        404
      );
    }

    return fallbackJson.contributions
      .map((d) => ({
        date: d.date,
        count: Number(d.count) || 0,
        level: Math.min(
          4,
          Math.max(0, Number(d.level) || 0)
        ) as ContributionLevel,
      }))
      .sort((a, b) => a.date.localeCompare(b.date));
  }
}
