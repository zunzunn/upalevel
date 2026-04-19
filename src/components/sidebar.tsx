'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Home, Scroll, User, Sun, Moon, Sword, Trophy, GitBranch } from 'lucide-react';
import { useGameStore } from '@/lib/game-store';

const navItems = [
  { href: '/dashboard', label: 'Quests', icon: Home },
  { href: '/quests', label: 'Journal', icon: Scroll },
  { href: '/skill-tree', label: 'Skills', icon: GitBranch },
  { href: '/leaderboard', label: 'Heroes', icon: Trophy },
  { href: '/profile', label: 'Hero', icon: User },
];

export function Sidebar() {
  const pathname = usePathname();
  const { theme, setTheme, character } = useGameStore();

  return (
    <aside
      className="flex flex-col w-[72px] min-h-[100dvh] border-r px-3 py-6 gap-4"
      style={{ background: 'var(--surface)', borderRightColor: 'var(--border)' }}
    >
      {/* Logo */}
      <div className="flex justify-center">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'var(--accent)' }}>
          <Sword className="w-5 h-5 text-[#0f0f13]" strokeWidth={2.5} />
        </div>
      </div>

      {/* Nav */}
      <nav className="flex flex-col gap-2 flex-1">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link key={href} href={href} className="group relative">
              <motion.div
                className="flex items-center justify-center w-12 h-12 rounded-xl transition-all duration-200"
                style={{
                  background: active ? 'var(--accent)' : 'transparent',
                }}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon
                  className="w-5 h-5 transition-colors duration-200"
                  style={{
                    color: active ? '#0f0f13' : 'var(--foreground-muted)',
                    strokeWidth: active ? 2.5 : 2,
                  }}
                />
              </motion.div>
              <div className="absolute left-full top-1/2 -translate-y-1/2 ml-3 px-2.5 py-1 rounded-lg text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200"
                style={{ background: 'var(--surface-raised)', color: 'var(--foreground)' }}>
                {label}
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="flex flex-col gap-3 items-center">
        {character && (
          <div className="flex flex-col items-center gap-1">
            <span className="text-[10px] font-mono font-medium uppercase tracking-wider" style={{ color: 'var(--foreground-muted)' }}>
              LVL
            </span>
            <span className="text-lg font-bold font-mono" style={{ color: 'var(--accent)' }}>
              {character.level}
            </span>
          </div>
        )}
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-200 cursor-pointer"
          style={{ background: 'var(--surface-raised)' }}
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? (
            <Sun className="w-4 h-4" style={{ color: 'var(--foreground-muted)' }} />
          ) : (
            <Moon className="w-4 h-4" style={{ color: 'var(--foreground-muted)' }} />
          )}
        </button>
      </div>
    </aside>
  );
}
