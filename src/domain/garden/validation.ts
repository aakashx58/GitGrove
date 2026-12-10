import { USERNAME_REGEX } from '@/src/domain/garden/constants';

export interface ValidationResult {
  ok: boolean;
  value: string;
  error?: string;
}

export function normalizeGitHubUsername(raw: string): string {
  return raw.trim().replace(/^@/, '');
}

export function validateGitHubUsername(raw: string): ValidationResult {
  const clean = normalizeGitHubUsername(raw);
  if (!clean) {
    return {
      ok: false,
      value: '',
      error: 'GitHub username is required.',
    };
  }
  if (!USERNAME_REGEX.test(clean)) {
    return {
      ok: false,
      value: clean,
      error:
        'Invalid GitHub username. Use 1–39 letters, numbers, or single hyphens.',
    };
  }
  return { ok: true, value: clean };
}

export function validateYearParam(raw: string | null): ValidationResult {
  const year = (raw || 'last').trim();
  if (year !== 'last' && !/^\d{4}$/.test(year)) {
    return {
      ok: false,
      value: year,
      error: 'Invalid year parameter.',
    };
  }
  return { ok: true, value: year };
}
