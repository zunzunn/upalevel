'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useGameStore } from '@/lib/game-store';

export default function Home() {
  const router = useRouter();
  const isOnboarded = useGameStore((s) => s.isOnboarded);

  useEffect(() => {
    if (isOnboarded) {
      router.replace('/dashboard');
    } else {
      router.replace('/onboarding');
    }
  }, [isOnboarded, router]);

  return (
    <div className="min-h-[100dvh] flex items-center justify-center" style={{ background: 'var(--bg)' }}>
      <div className="w-8 h-8 rounded-full shimmer" />
    </div>
  );
}
