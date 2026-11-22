import type { Metadata } from 'next';
import { Fraunces, IBM_Plex_Mono, Spectral } from 'next/font/google';
import { Providers } from '@/components/providers';
import './globals.css';
import './ledger.css';

const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-fraunces', display: 'swap' });
const spectral = Spectral({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-spectral', display: 'swap' });
const plex = IBM_Plex_Mono({ subsets: ['latin'], weight: ['400', '500', '600'], variable: '--font-plex', display: 'swap' });

export const metadata: Metadata = {
  title: 'Each Year Defined — Cultural Archaeology',
  description:
    'An index of the years that shaped us. Excavate a year and recover what defined it, what it meant, and what it set in motion.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${spectral.variable} ${plex.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
