'use client';

import React from 'react';
import { cn } from '@/src/shared/utils';

type ButtonVariant = 'primary' | 'secondary' | 'obsidian' | 'dangerGhost';
type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'border border-emerald-700/90 dark:border-emerald-500/40 bg-gradient-to-b from-emerald-600 to-emerald-700 text-white shadow-[0_1px_2px_rgba(6,78,59,0.22),inset_0_1px_0_rgba(255,255,255,0.22)] hover:from-emerald-500 hover:to-emerald-700 dark:hover:from-emerald-500 dark:hover:to-emerald-600 hover:shadow-[0_6px_14px_-3px_rgba(5,150,105,0.35),inset_0_1px_0_rgba(255,255,255,0.28)] focus-visible:ring-emerald-600',
  secondary:
    'border border-slate-200 dark:border-[#2E2E2E] bg-gradient-to-b from-white to-slate-50 dark:from-[#222222] dark:to-[#181818] text-slate-700 dark:text-[#F4F4F5] shadow-[0_1px_2px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,0.8)] dark:shadow-[0_1px_2px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.06)] hover:border-slate-300 dark:hover:border-[#444444] focus-visible:ring-emerald-600 dark:focus-visible:ring-emerald-500',
  obsidian:
    'bg-slate-950 hover:bg-slate-800 dark:bg-[#F4F4F5] dark:hover:bg-white text-white dark:text-black shadow-[0_2px_8px_rgba(15,23,42,0.18)] focus-visible:ring-emerald-600',
  dangerGhost:
    'border border-red-300 dark:border-red-500/40 text-red-900 dark:text-[#F4F4F5] hover:bg-red-100 dark:hover:bg-red-900/40 focus-visible:ring-red-500',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-3.5 py-2 text-xs rounded-lg',
  md: 'h-11 px-5 text-sm rounded-lg',
  lg: 'h-11 px-5 text-xs sm:text-sm rounded-xl',
  icon: 'w-9 h-9 rounded-lg',
};

export function Button({
  variant = 'primary',
  size = 'sm',
  className,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        'inline-flex items-center justify-center gap-2 font-semibold whitespace-nowrap shrink-0 active:translate-y-px disabled:opacity-50 disabled:shadow-none disabled:cursor-not-allowed transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-black',
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className
      )}
      {...props}
    />
  );
}
