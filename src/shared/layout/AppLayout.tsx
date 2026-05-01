'use client';

import { ReactNode } from 'react';
import { Header } from '@/shared/components/Header';
import { Footer } from '@/shared/components/Footer';

type AppLayoutProps = {
  children: ReactNode;
};

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

