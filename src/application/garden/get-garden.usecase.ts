import { buildGardenMetrics } from '@/src/domain/garden/metrics';
import type { GardenPayload } from '@/src/domain/garden/entities';
import {
  validateGitHubUsername,
  validateYearParam,
} from '@/src/domain/garden/validation';
import {
  GardenRepositoryError,
  type IGardenRepository,
} from '@/src/application/garden/ports';

export class GetGardenUseCase {
  constructor(private readonly repository: IGardenRepository) {}

  async execute(
    rawUsername: string,
    rawYear: string | null
  ): Promise<GardenPayload> {
    const usernameCheck = validateGitHubUsername(rawUsername);
    if (!usernameCheck.ok) {
      throw new GardenRepositoryError(
        usernameCheck.error || 'Invalid GitHub username.',
        400
      );
    }

    const yearCheck = validateYearParam(rawYear);
    if (!yearCheck.ok) {
      throw new GardenRepositoryError(
        yearCheck.error || 'Invalid year parameter.',
        400
      );
    }

    const username = usernameCheck.value;
    const year = yearCheck.value;

    const [{ profile, repos }, rawDays] = await Promise.all([
      this.repository.fetchProfileAndRepos(username),
      this.repository.fetchContributionDays(username, year),
    ]);

    const currentYear = new Date().getUTCFullYear();
    const createdYear = Math.max(
      2008,
      new Date(profile.createdAt).getUTCFullYear() || currentYear - 4
    );
    const availableYears: number[] = [];
    for (
      let y = currentYear;
      y >= createdYear && availableYears.length < 8;
      y--
    ) {
      availableYears.push(y);
    }

    const { days, weeksCount, monthlyTotals, stats } =
      buildGardenMetrics(rawDays);

    return {
      profile,
      year,
      availableYears,
      days,
      weeksCount,
      monthlyTotals,
      stats,
      repos,
    };
  }
}
