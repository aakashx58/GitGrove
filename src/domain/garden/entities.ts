export type ContributionLevel = 0 | 1 | 2 | 3 | 4;

export interface RawContributionDay {
  date: string; // YYYY-MM-DD
  count: number;
  level: ContributionLevel;
}

export interface ContributionDay extends RawContributionDay {
  weekday: number; // 0 = Sunday .. 6 = Saturday
  weekIndex: number; // 0 .. ~52
}

export interface GitHubProfile {
  login: string;
  name: string;
  avatarUrl: string;
  bio: string | null;
  company: string | null;
  location: string | null;
  blog: string | null;
  followers: number;
  following: number;
  publicRepos: number;
  createdAt: string;
  htmlUrl: string;
}

export interface GitHubRepoSummary {
  name: string;
  description: string | null;
  language: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
  url: string;
}

export interface MonthlyTotal {
  key: string; // YYYY-MM
  label: string; // Jan, Feb, ...
  count: number;
  activeDays: number;
}

export interface MonthlySummary {
  months: MonthlyTotal[];
  maxCount: number;
  peakMonth: MonthlyTotal | null;
  activeMonthCount: number;
  averageMonthly: number;
}

export interface GardenStats {
  totalContributions: number;
  activeDays: number;
  totalDays: number;
  longestStreak: number;
  longestStreakRange: { start: string; end: string } | null;
  currentStreak: number;
  peakDay: ContributionDay | null;
  averagePerActiveDay: number;
  dominantWeekday: string;
}

export interface GardenPayload {
  profile: GitHubProfile;
  year: string; // 'last' or '2026', etc.
  availableYears: number[];
  days: ContributionDay[];
  weeksCount: number;
  monthlyTotals: MonthlyTotal[];
  stats: GardenStats;
  repos: GitHubRepoSummary[];
}

export type BiomeId = 'spring' | 'summer' | 'autumn' | 'winter';
export type ViewMode = 'isometric' | 'grid';

export interface BiomeTheme {
  id: BiomeId;
  name: string;
  subtitle: string;
  soilBase: string;
  soilSideLeft: string;
  soilSideRight: string;
  soilRim: string;
  gridEmpty: string;
  levelColors: [string, string, string, string, string];
  accentHex: string;
  swatchHex: string;
  stageNames: [string, string, string, string, string];
}
