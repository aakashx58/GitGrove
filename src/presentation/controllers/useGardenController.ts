'use client';

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { BIOMES } from '@/src/domain/garden/constants';
import type {
  BiomeId,
  ContributionDay,
  GardenPayload,
  ViewMode,
} from '@/src/domain/garden/entities';
import { computeMonthlySummary } from '@/src/domain/garden/metrics';
import { validateGitHubUsername } from '@/src/domain/garden/validation';
import { exportGardenPng } from '@/src/infrastructure/browser/garden-export.service';
import {
  mergeAndSaveRecentUsername,
  readRecentUsernames,
} from '@/src/infrastructure/browser/garden-storage';
import { useTheme } from '@/src/presentation/providers/ThemeProvider';

export interface GardenControllerOptions {
  initialUsername?: string;
  initialBiome?: BiomeId;
}

export function useGardenController({
  initialUsername = '',
  initialBiome = 'spring',
}: GardenControllerOptions = {}) {
  const { isDark, toggleTheme } = useTheme();
  const [usernameInput, setUsernameInput] = useState(initialUsername);
  const [activeUsername, setActiveUsername] = useState('');
  const [selectedYear, setSelectedYear] = useState<string>('last');
  const [biome, setBiome] = useState<BiomeId>(initialBiome);
  const [viewMode, setViewMode] = useState<ViewMode>('isometric');

  const [garden, setGarden] = useState<GardenPayload | null>(null);
  const [selectedDay, setSelectedDay] = useState<ContributionDay | null>(null);
  const [hoveredMonthKey, setHoveredMonthKey] = useState<string | null>(null);
  const [recentUsers, setRecentUsers] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [errorRetryable, setErrorRetryable] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const lastScrollY = useRef(0);
  const abortRef = useRef<AbortController | null>(null);
  const sessionCacheRef = useRef<Map<string, GardenPayload>>(new Map());
  const initialLoadedRef = useRef(false);

  // Sync recent searches from localStorage
  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (!active) return;
      setRecentUsers(readRecentUsernames());
    });
    return () => {
      active = false;
    };
  }, []);

  // Hide header on scroll down, show on scroll up (rAF-throttled)
  useEffect(() => {
    let rafId: number | null = null;

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        const currentY = window.scrollY;
        if (currentY <= 16) {
          setHeaderHidden(false);
        } else if (currentY > lastScrollY.current + 6 && currentY > 64) {
          setHeaderHidden(true);
        } else if (currentY < lastScrollY.current - 4) {
          setHeaderHidden(false);
        }
        lastScrollY.current = currentY;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Quick '/' shortcut to focus username lookup when outside form controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        target?.isContentEditable
      ) {
        return;
      }
      e.preventDefault();
      inputRef.current?.focus();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Cancel pending network requests on unmount
  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const applyGardenPayload = useCallback(
    (payload: GardenPayload, requestedYear: string) => {
      const cacheKey = `${payload.profile.login.toLowerCase()}:${requestedYear}`;
      sessionCacheRef.current.set(cacheKey, payload);
      setGarden(payload);
      setActiveUsername(payload.profile.login);
      setUsernameInput(payload.profile.login);
      setSelectedDay(
        payload.stats.peakDay ?? payload.days[payload.days.length - 1] ?? null
      );
      setHoveredMonthKey(null);
      setRecentUsers((prev) =>
        mergeAndSaveRecentUsername(prev, payload.profile.login)
      );
    },
    []
  );

  const loadGarden = useCallback(
    async (user: string, year: string) => {
      const check = validateGitHubUsername(user);
      if (!check.ok) {
        setFieldError(check.error || 'GitHub username is required.');
        setError(null);
        inputRef.current?.focus();
        return;
      }

      const clean = check.value;
      const cacheKey = `${clean.toLowerCase()}:${year}`;
      const cached = sessionCacheRef.current.get(cacheKey);
      if (cached) {
        setFieldError(null);
        setError(null);
        applyGardenPayload(cached, year);
        return;
      }

      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setLoading(true);
      setFieldError(null);
      setError(null);
      setErrorRetryable(false);

      try {
        const res = await fetch(
          `/api/garden?username=${encodeURIComponent(clean)}&year=${encodeURIComponent(year)}`,
          { signal: controller.signal }
        );
        const body = (await res.json().catch(() => ({}))) as {
          error?: string;
        } & Partial<GardenPayload>;
        if (!res.ok) {
          const isClientErr = res.status === 400 || res.status === 404;
          setErrorRetryable(!isClientErr);
          throw new Error(
            body.error ||
              (res.status === 404
                ? `GitHub user "${clean}" was not found.`
                : 'Could not fetch GitHub contribution history.')
          );
        }

        applyGardenPayload(body as GardenPayload, year);
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        if (err instanceof TypeError) {
          setErrorRetryable(true);
          setError(
            'Network error while reaching GitHub. Check your connection and try again.'
          );
        } else {
          setError(
            err instanceof Error
              ? err.message
              : 'Unable to reach GitHub right now.'
          );
        }
      } finally {
        if (abortRef.current === controller) {
          setLoading(false);
        }
      }
    },
    [applyGardenPayload]
  );

  // Auto-load initial username when arriving from the landing page (?username=...)
  useEffect(() => {
    if (initialLoadedRef.current || !initialUsername.trim()) return;
    initialLoadedRef.current = true;
    const cleanCheck = validateGitHubUsername(initialUsername);
    if (!cleanCheck.ok) return;
    Promise.resolve().then(() => {
      loadGarden(cleanCheck.value, 'last');
    });
  }, [initialUsername, loadGarden]);

  const handleUsernameChange = useCallback((value: string) => {
    setUsernameInput(value);
    setFieldError((prev) => (prev ? null : prev));
  }, []);

  const handleSearchSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const check = validateGitHubUsername(usernameInput);
      if (!check.ok) {
        setFieldError(check.error || 'GitHub username is required.');
        inputRef.current?.focus();
        return;
      }
      setFieldError(null);
      setSelectedYear('last');
      loadGarden(check.value, 'last');
    },
    [loadGarden, usernameInput]
  );

  const handleSelectProfile = useCallback(
    (login: string) => {
      setFieldError(null);
      setUsernameInput(login);
      setSelectedYear('last');
      loadGarden(login, 'last');
    },
    [loadGarden]
  );

  const handleYearChange = useCallback(
    (year: string) => {
      setSelectedYear(year);
      loadGarden(activeUsername, year);
    },
    [activeUsername, loadGarden]
  );

  const handleExport = useCallback(async () => {
    if (!svgRef.current || !garden || exporting) return;
    setExporting(true);
    setError(null);
    try {
      await exportGardenPng(svgRef.current, garden, biome, isDark);
    } catch {
      setErrorRetryable(false);
      setError('Could not export the garden image. Please try again.');
    } finally {
      setExporting(false);
    }
  }, [biome, exporting, garden, isDark]);

  const scrollToUsernameInput = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => inputRef.current?.focus(), 260);
  }, []);

  const selectBiomeAndScroll = useCallback((nextBiome: BiomeId) => {
    setBiome(nextBiome);
    document
      .getElementById('garden-plot')
      ?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const dismissError = useCallback(() => setError(null), []);
  const retryLoad = useCallback(
    () => loadGarden(activeUsername || usernameInput, selectedYear),
    [activeUsername, loadGarden, selectedYear, usernameInput]
  );

  const currentBiome = BIOMES[biome];
  const inspectedDay = selectedDay ?? garden?.stats.peakDay ?? null;
  const monthlySummary = useMemo(
    () => computeMonthlySummary(garden ? garden.monthlyTotals : []),
    [garden]
  );
  const inspectedMonth =
    monthlySummary.months.find((m) => m.key === hoveredMonthKey) ??
    monthlySummary.peakMonth ??
    null;

  return {
    usernameInput,
    activeUsername,
    selectedYear,
    biome,
    currentBiome,
    viewMode,
    isDark,
    garden,
    inspectedDay,
    monthlySummary,
    inspectedMonth,
    recentUsers,
    loading,
    fieldError,
    error,
    errorRetryable,
    exporting,
    headerHidden,
    svgRef,
    inputRef,
    setBiome,
    setViewMode,
    setSelectedDay,
    setHoveredMonthKey,
    handleUsernameChange,
    handleSearchSubmit,
    handleSelectProfile,
    handleYearChange,
    handleExport,
    scrollToUsernameInput,
    selectBiomeAndScroll,
    toggleTheme,
    dismissError,
    retryLoad,
  };
}
