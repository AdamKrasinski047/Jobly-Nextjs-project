import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import Providers from './providers';
import { ClerkProvider } from '@clerk/nextjs';
import { isClerkConfigured } from '@/utils/env';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Jobly — Zarządzanie aplikacjami o pracę',
    template: '%s | Jobly',
  },
  description:
    'Nowoczesny system śledzenia wysłanych CV, rozmów kwalifikacyjnych i statystyk rekrutacyjnych w jednym miejscu.',
  keywords: [
    'aplikacje o pracę',
    'rekrutacja IT',
    'śledzenie CV',
    'job tracker',
    'kariera',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const content = (
    <html lang='pl' suppressHydrationWarning className={jakarta.variable}>
      <body className={cn(jakarta.className, 'min-h-screen antialiased')}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );

  if (!isClerkConfigured()) {
    return content;
  }

  return <ClerkProvider>{content}</ClerkProvider>;
}