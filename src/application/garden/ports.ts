import type {
  GitHubProfile,
  GitHubRepoSummary,
  RawContributionDay,
} from '@/src/domain/garden/entities';

export class GardenRepositoryError extends Error {
  public readonly statusCode: number;

  constructor(message: string, statusCode = 502) {
    super(message);
    this.name = 'GardenRepositoryError';
    this.statusCode = statusCode;
  }
}

export interface IGardenRepository {
  fetchProfileAndRepos(username: string): Promise<{
    profile: GitHubProfile;
    repos: GitHubRepoSummary[];
  }>;
  fetchContributionDays(
    username: string,
    year: string
  ): Promise<RawContributionDay[]>;
}
