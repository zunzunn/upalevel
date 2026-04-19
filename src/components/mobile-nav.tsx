'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { Home, Scroll, User, Trophy, GitBranch } from 'lucide-react';

const navItems = [
  { href: '/dashboard', label: 'Quests', icon: Home },
  { href: '/quests', label: 'Journal', icon: Scroll },
  { href: '/skill-tree', label: 'Skills', icon: GitBranch },
  { href: '/leaderboard', label: 'Heroes', icon: Trophy },
  { href: '/profile', label: 'Hero', icon: User },
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav
      className="flex items-center justify-around px-2 py-3 border-t"
      style={{
        background: 'var(--surface)',
        borderTopColor: 'var(--border)',
        paddingBottom: 'max(12px, env(safe-area-inset-bottom))',
      }}
    >
      {navItems.map(({ href, label, icon: Icon }) => {
        const active = pathname === href;
        return (
          <Link key={href} href={href} className="flex flex-col items-center gap-1 relative px-1">
            <motion.div
              className="flex items-center justify-center w-11 h-11 rounded-full"
              style={{
                background: active ? 'var(--accent)' : 'transparent',
              }}
              whileTap={{ scale: 0.9 }}
            >
              <Icon
                className="w-4.5 h-4.5"
                style={{
                  color: active ? '#0f0f13' : 'var(--foreground-muted)',
                  strokeWidth: active ? 2.5 : 2,
                }}
              />
            </motion.div>
            <span
              className="text-[10px] font-medium"
              style={{ color: active ? 'var(--accent)' : 'var(--foreground-muted)' }}
            >
              {label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
