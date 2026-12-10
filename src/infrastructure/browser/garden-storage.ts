const RECENT_STORAGE_KEY = 'gitgrove_recent_usernames';
const THEME_STORAGE_KEY = 'gitgrove_theme';
const MAX_RECENT_USERS = 5;

export function readRecentUsernames(): string[] {
  try {
    const saved = localStorage.getItem(RECENT_STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item): item is string => typeof item === 'string')
      .slice(0, MAX_RECENT_USERS);
  } catch {
    return [];
  }
}

export function mergeAndSaveRecentUsername(
  prev: string[],
  login: string
): string[] {
  const next = [
    login,
    ...prev.filter((item) => item.toLowerCase() !== login.toLowerCase()),
  ].slice(0, MAX_RECENT_USERS);

  try {
    localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage write errors
  }

  return next;
}

export function readThemePreference(): boolean {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
  } catch {
    return false;
  }
}

export function saveThemePreference(isDark: boolean): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
  } catch {
    // Ignore storage write errors
  }
}
