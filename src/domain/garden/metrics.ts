import { MONTH_ABBR, WEEKDAYS } from '@/src/domain/garden/constants';
import type {
  ContributionDay,
  ContributionLevel,
  GardenStats,
  MonthlySummary,
  MonthlyTotal,
  RawContributionDay,
} from '@/src/domain/garden/entities';

export function estimateCountFromLevel(level: ContributionLevel): number {
  switch (level) {
    case 0:
      return 0;
    case 1:
      return 2;
    case 2:
      return 5;
    case 3:
      return 9;
    case 4:
      return 15;
  }
}

export function formatGardenDate(dateStr: string): string {
  const dt = new Date(`${dateStr}T00:00:00Z`);
  return dt.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function dateHash(dateStr: string): number {
  let h = 0;
  for (let i = 0; i < dateStr.length; i++) {
    h = (h * 31 + dateStr.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

export function buildGardenMetrics(rawDays: RawContributionDay[]): {
  days: ContributionDay[];
  weeksCount: number;
  monthlyTotals: MonthlyTotal[];
  stats: GardenStats;
} {
  if (rawDays.length === 0) {
    return {
      days: [],
      weeksCount: 0,
      monthlyTotals: [],
      stats: {
        totalContributions: 0,
        activeDays: 0,
        totalDays: 0,
        longestStreak: 0,
        longestStreakRange: null,
        currentStreak: 0,
        peakDay: null,
        averagePerActiveDay: 0,
        dominantWeekday: 'Monday',
      },
    };
  }

  const firstDate = new Date(`${rawDays[0].date}T00:00:00Z`);
  const firstWeekday = firstDate.getUTCDay();

  const days: ContributionDay[] = rawDays.map((d, idx) => {
    const dt = new Date(`${d.date}T00:00:00Z`);
    const weekday = dt.getUTCDay();
    const weekIndex = Math.floor((idx + firstWeekday) / 7);
    return {
      date: d.date,
      count: d.count,
      level: d.level,
      weekday,
      weekIndex,
    };
  });

  const weeksCount = days[days.length - 1].weekIndex + 1;

  const monthMap = new Map<
    string,
    { label: string; count: number; activeDays: number }
  >();
  const weekdayTotals = [0, 0, 0, 0, 0, 0, 0];

  let totalContributions = 0;
  let activeDays = 0;
  let peakDay: ContributionDay | null = null;

  let longestStreak = 0;
  let longestStreakRange: { start: string; end: string } | null = null;
  let runningStreak = 0;
  let runningStart = '';

  for (const day of days) {
    totalContributions += day.count;
    weekdayTotals[day.weekday] += day.count;

    if (day.count > 0) {
      activeDays += 1;
      if (runningStreak === 0) {
        runningStart = day.date;
      }
      runningStreak += 1;
      if (runningStreak > longestStreak) {
        longestStreak = runningStreak;
        longestStreakRange = { start: runningStart, end: day.date };
      }
    } else {
      runningStreak = 0;
    }

    if (!peakDay || day.count > peakDay.count) {
      peakDay = day;
    }

    const monthKey = day.date.slice(0, 7);
    const monthNum = parseInt(day.date.slice(5, 7), 10) - 1;
    const existing = monthMap.get(monthKey) ?? {
      label: MONTH_ABBR[monthNum] || monthKey,
      count: 0,
      activeDays: 0,
    };
    existing.count += day.count;
    if (day.count > 0) existing.activeDays += 1;
    monthMap.set(monthKey, existing);
  }

  let currentStreak = 0;
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].count > 0) {
      currentStreak += 1;
    } else if (i === days.length - 1) {
      continue;
    } else {
      break;
    }
  }

  let bestWeekdayIdx = 0;
  for (let i = 1; i < 7; i++) {
    if (weekdayTotals[i] > weekdayTotals[bestWeekdayIdx]) {
      bestWeekdayIdx = i;
    }
  }

  const monthlyTotals: MonthlyTotal[] = Array.from(monthMap.entries()).map(
    ([key, val]) => ({
      key,
      label: val.label,
      count: val.count,
      activeDays: val.activeDays,
    })
  );

  return {
    days,
    weeksCount,
    monthlyTotals,
    stats: {
      totalContributions,
      activeDays,
      totalDays: days.length,
      longestStreak,
      longestStreakRange,
      currentStreak,
      peakDay,
      averagePerActiveDay:
        activeDays > 0
          ? Math.round((totalContributions / activeDays) * 10) / 10
          : 0,
      dominantWeekday: WEEKDAYS[bestWeekdayIdx],
    },
  };
}

export function computeMonthlySummary(
  monthlyTotals: MonthlyTotal[]
): MonthlySummary {
  const months = monthlyTotals.slice(-12);
  if (months.length === 0) {
    return {
      months: [],
      maxCount: 1,
      peakMonth: null,
      activeMonthCount: 0,
      averageMonthly: 0,
    };
  }

  const maxCount = Math.max(1, ...months.map((m) => m.count));
  const peakMonth = months.reduce(
    (best, m) => (m.count > best.count ? m : best),
    months[0]
  );
  const activeMonthCount = months.filter((m) => m.count > 0).length;
  const total = months.reduce((sum, m) => sum + m.count, 0);

  return {
    months,
    maxCount,
    peakMonth,
    activeMonthCount,
    averageMonthly: Math.round(total / months.length),
  };
}
