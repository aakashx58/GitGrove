import type {
  ContributionLevel,
  RawContributionDay,
} from '@/src/domain/garden/entities';
import { estimateCountFromLevel } from '@/src/domain/garden/metrics';

export function parseGitHubContributionsHtml(
  html: string
): RawContributionDay[] {
  const tooltipCounts = new Map<string, number>();

  // Match <tool-tip ... for="contribution-day-component-...">12 contributions on ...</tool-tip>
  const tooltipRegex =
    /<tool-tip[^>]*\bfor="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/gi;
  let tooltipMatch: RegExpExecArray | null;
  while ((tooltipMatch = tooltipRegex.exec(html)) !== null) {
    const id = tooltipMatch[1];
    const text = tooltipMatch[2].replace(/\s+/g, ' ').trim();
    if (/^No contributions/i.test(text)) {
      tooltipCounts.set(id, 0);
    } else {
      const numMatch = text.match(/^(\d[\d,]*)\s+contribution/i);
      if (numMatch) {
        tooltipCounts.set(id, parseInt(numMatch[1].replace(/,/g, ''), 10));
      }
    }
  }

  const results: RawContributionDay[] = [];
  const tdRegex = /<td\b([^>]*\bdata-date="(\d{4}-\d{2}-\d{2})"[^>]*)>/gi;
  let tdMatch: RegExpExecArray | null;

  while ((tdMatch = tdRegex.exec(html)) !== null) {
    const attrs = tdMatch[1];
    const date = tdMatch[2];
    const levelMatch = attrs.match(/\bdata-level="([0-4])"/);
    const idMatch = attrs.match(/\bid="([^"]+)"/);

    const level = (levelMatch ? Number(levelMatch[1]) : 0) as ContributionLevel;
    const id = idMatch ? idMatch[1] : '';
    const parsedCount =
      id && tooltipCounts.has(id)
        ? tooltipCounts.get(id)!
        : estimateCountFromLevel(level);

    results.push({
      date,
      count: parsedCount,
      level,
    });
  }

  results.sort((a, b) => a.date.localeCompare(b.date));
  return results;
}
