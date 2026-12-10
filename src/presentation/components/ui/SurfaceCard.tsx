'use client';

import React from 'react';
import { cn } from '@/src/shared/utils';

interface SurfaceCardProps extends React.HTMLAttributes<HTMLElement> {
  as?: 'section' | 'div';
  children: React.ReactNode;
}

export function SurfaceCard({
  as = 'section',
  className,
  children,
  ...props
}: SurfaceCardProps) {
  const Component = as;
  return (
    <Component
      className={cn(
        'rounded-xl border border-slate-200 dark:border-[#262626] bg-white dark:bg-[#121212] overflow-hidden',
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
}

interface SurfaceCardHeaderProps {
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
  className?: string;
}

export function SurfaceCardHeader({
  title,
  subtitle,
  right,
  className,
}: SurfaceCardHeaderProps) {
  return (
    <div
      className={cn(
        'px-4 sm:px-6 py-4 border-b border-slate-200 dark:border-[#262626] flex flex-wrap items-center justify-between gap-3',
        className
      )}
    >
      <div className="min-w-0">
        <h3 className="font-display text-base font-semibold text-slate-900 dark:text-[#F4F4F5] truncate">
          {title}
        </h3>
        {subtitle && (
          <p className="text-xs text-slate-500 dark:text-[#A1A1AA] mt-0.5 truncate">
            {subtitle}
          </p>
        )}
      </div>
      {right && <div className="shrink-0">{right}</div>}
    </div>
  );
}
