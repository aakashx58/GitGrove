import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { ThemeProvider } from '@/src/presentation/providers/ThemeProvider';
import './globals.css';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'GitGrove — GitHub Contribution Garden',
  description:
    'Fetch any GitHub username and visualize their yearly contributions as a living botanical garden.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/assets/aistudio/logo_96c0cd03.png', type: 'image/png' },
    ],
    apple: '/assets/aistudio/logo_96c0cd03.png',
  },
  openGraph: {
    title: 'GitGrove — GitHub Contribution Garden',
    description:
      'Fetch any GitHub username and visualize their yearly contributions as a living botanical garden.',
    type: 'website',
    images: ['/assets/aistudio/logo_96c0cd03.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GitGrove — GitHub Contribution Garden',
    description:
      'Fetch any GitHub username and visualize their yearly contributions as a living botanical garden.',
    images: ['/assets/aistudio/logo_96c0cd03.png'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={plusJakarta.variable}
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#F8FAFC] text-slate-900 antialiased selection:bg-emerald-100 selection:text-emerald-900 dark:bg-black dark:text-[#F4F4F5] dark:selection:bg-emerald-500/30 dark:selection:text-emerald-200"
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
