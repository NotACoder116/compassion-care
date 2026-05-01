import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { AppProviders } from './providers/AppProviders';
import '@/styles/globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'CompassionCare - Professional Healthcare Staffing',
  description: 'Connecting healthcare facilities with top-tier nursing professionals instantly.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}

