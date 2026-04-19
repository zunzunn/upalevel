'use client';

import { useEffect } from 'react';
import { useGameStore } from '@/lib/game-store';
import { Sidebar } from './sidebar';
import { MobileNav } from './mobile-nav';

export function GameShell({ children }: { children: React.ReactNode }) {
  const theme = useGameStore((s) => s.theme);
  const isOnboarded = useGameStore((s) => s.isOnboarded);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
    } else {
      root.classList.remove('light');
    }
  }, [theme]);

  if (!isOnboarded) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-[100dvh]">
      {/* Desktop sidebar */}
      <div className="hidden md:flex">
        <Sidebar />
      </div>

      {/* Main content */}
      <main className="flex-1 min-h-[100dvh] overflow-y-auto">
        {children}
      </main>

      {/* Mobile bottom nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50">
        <MobileNav />
      </div>
    </div>
  );
}
