'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { BiomeId } from '@/src/domain/garden/entities';
import { useTheme } from '@/src/presentation/providers/ThemeProvider';
import { GardenFooter } from '@/src/presentation/views/garden/GardenFooter';
import { LandingCapabilities } from '@/src/presentation/views/landing/LandingCapabilities';
import { LandingHeader } from '@/src/presentation/views/landing/LandingHeader';
import { LandingHero } from '@/src/presentation/views/landing/LandingHero';
import { LandingWorkflow } from '@/src/presentation/views/landing/LandingWorkflow';

export function LandingView() {
  const router = useRouter();
  const { isDark, toggleTheme } = useTheme();
  const [biome, setBiome] = useState<BiomeId>('spring');
  const [headerHidden, setHeaderHidden] = useState(false);
  const lastScrollY = useRef(0);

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

  const handleOpenProduct = useCallback(() => {
    router.push(`/garden?biome=${encodeURIComponent(biome)}`);
  }, [biome, router]);

  const handleFooterBiomeSelect = useCallback(
    (nextBiome: BiomeId) => {
      setBiome(nextBiome);
      router.push(`/garden?biome=${encodeURIComponent(nextBiome)}`);
    },
    [router]
  );

  return (
    <div className="min-h-screen flex flex-col">
      <LandingHeader
        headerHidden={headerHidden}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />

      <main
        id="top"
        className="flex-1 max-w-[1280px] w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-14 space-y-14 sm:space-y-20"
      >
        <LandingHero biome={biome} isDark={isDark} onSelectBiome={setBiome} />

        <LandingCapabilities
          biome={biome}
          isDark={isDark}
          onSelectBiome={setBiome}
        />

        <LandingWorkflow biome={biome} />
      </main>

      <GardenFooter
        biome={biome}
        hasGarden={false}
        onFocusSearch={handleOpenProduct}
        onSelectBiome={handleFooterBiomeSelect}
      />
    </div>
  );
}
