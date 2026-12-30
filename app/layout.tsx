import { Providers } from '@/components/layout/Providers';
import type { ProvidersProps } from '@/types/layout-types';
import type { Metadata } from 'next';
import { Inter, Noto_Serif } from 'next/font/google';
import './globals.css';

const inter = Inter({ variable: '--font-inter', subsets: ['latin'] });
const notoSerif = Noto_Serif({
  variable: '--font-noto-serif',
  subsets: ['latin'],
  style: ['normal', 'italic'],
});

export const metadata: Metadata = {
  title: 'Mesa',
  description: 'Your digital kitchen journal for the modern epicurean.',
};

export default function RootLayout({ children }: ProvidersProps) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${notoSerif.variable}`}>
      <body className="min-h-dvh antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
