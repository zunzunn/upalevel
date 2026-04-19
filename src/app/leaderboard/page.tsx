'use client';

import { motion } from 'framer-motion';
import { useGameStore } from '@/lib/game-store';
import { buildLeaderboard } from '@/lib/leaderboard-data';
import { Trophy, Flame, Star, ChevronDown } from 'lucide-react';
import { useState } from 'react';

function getWeekStart(): Date {
  const now = new Date();
  const day = now.getDay();
  const diff = now.getDate() - day + (day === 0 ? -6 : 1);
  return new Date(now.setDate(diff));
}

const RANK_COLORS = {
  1: '#fbbf24',
  2: '#94a3b8',
  3: '#cd7c3f',
};

const RANK_ICONS = {
  1: Trophy,
  2: Star,
  3: Star,
};

export default function LeaderboardPage() {
  const state = useGameStore();
  const [sortBy, setSortBy] = useState<'xp' | 'streak' | 'quests'>('xp');
  const leaderboard = buildLeaderboard(
    { character: state.character, quests: state.quests, xpHistory: state.xpHistory, isOnboarded: state.isOnboarded, theme: state.theme },
    getWeekStart()
  );

  const sorted = [...leaderboard].sort((a, b) => {
    if (sortBy === 'xp') return b.totalXp - a.totalXp;
    if (sortBy === 'streak') return b.streak - a.streak;
    return b.questsCompleted - a.questsCompleted;
  });

  // Insert rank numbers after sort
  const ranked = sorted.map((e, i) => ({ ...e, rank: i + 1 }));

  return (
    <div className="min-h-[100dvh] p-4 md:p-6 pb-24 md:pb-6" style={{ background: 'var(--bg)' }}>
      <div className="mb-6">
        <h1 className="text-2xl font-bold font-display tracking-tight" style={{ color: 'var(--foreground)' }}>
          Hall of Heroes
        </h1>
        <p className="text-sm mt-1" style={{ color: 'var(--foreground-muted)' }}>
          Week of {getWeekStart().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
        </p>
      </div>

      {/* Sort toggle */}
      <div className="flex gap-2 mb-6">
        {(['xp', 'streak', 'quests'] as const).map((s) => (
          <button
            key={s}
            onClick={() => setSortBy(s)}
            className="px-4 py-2 rounded-xl text-sm font-medium transition-all"
            style={{
              background: sortBy === s ? 'var(--accent)' : 'var(--surface)',
              color: sortBy === s ? '#0f0f13' : 'var(--foreground-muted)',
              border: `1px solid ${sortBy === s ? 'var(--accent)' : 'var(--border)'}`,
            }}
          >
            {s === 'xp' ? 'XP' : s === 'streak' ? 'Streak' : 'Quests'}
          </button>
        ))}
      </div>

      {/* Top 3 podium */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        {[1, 0, 2].map((pos) => {
          const entry = ranked[pos];
          if (!entry) return null;
          const RankIcon = RANK_ICONS[entry.rank as 1 | 2 | 3];
          const color = RANK_COLORS[entry.rank as 1 | 2 | 3] || 'var(--foreground-muted)';
          const isUser = entry.isUser;

          return (
            <motion.div
              key={entry.rank}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: pos * 0.1, type: 'spring', stiffness: 300, damping: 25 }}
              className="game-card p-4 text-center flex flex-col items-center gap-2"
              style={{
                order: pos === 0 ? -1 : pos,
                border: isUser ? `2px solid var(--accent)` : undefined,
              }}
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: `${color}20`, border: `2px solid ${color}` }}
              >
                <RankIcon className="w-5 h-5" style={{ color }} strokeWidth={2} />
              </div>
              <span className="text-2xl font-bold font-mono" style={{ color }}>
                #{entry.rank}
              </span>
              <p className="text-sm font-semibold truncate w-full" style={{ color: 'var(--foreground)' }}>
                {entry.name}
              </p>
              <p className="text-lg font-bold font-display" style={{ color }}>
                {entry.level} LvL
              </p>
              {entry.isUser && (
                <span className="text-xs font-bold px-2 py-0.5 rounded-full" style={{ background: 'var(--accent)', color: '#0f0f13' }}>
                  YOU
                </span>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Full list */}
      <div className="flex flex-col gap-2">
        {ranked.map((entry, i) => {
          const isUser = entry.isUser;
          const inTop3 = entry.rank <= 3;

          return (
            <motion.div
              key={`${entry.name}-${entry.rank}`}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.03 }}
              className="game-card p-4 flex items-center gap-4"
              style={{
                background: isUser ? 'var(--surface)' : undefined,
                border: isUser ? `1px solid var(--accent)` : undefined,
                opacity: inTop3 ? 0.7 : 1,
              }}
            >
              <span className="text-lg font-mono font-bold w-8 text-center shrink-0" style={{ color: inTop3 ? RANK_COLORS[entry.rank as 1 | 2 | 3] : 'var(--foreground-muted)' }}>
                {entry.rank}
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>{entry.name}</p>
                  {entry.isUser && (
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full" style={{ background: 'var(--accent)', color: '#0f0f13' }}>YOU</span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-4 shrink-0">
                <div className="text-right">
                  <p className="text-sm font-mono font-bold" style={{ color: 'var(--accent)' }}>
                    {entry.totalXp.toLocaleString()} XP
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5" style={{ color: entry.streak > 0 ? '#f59e0b' : 'var(--foreground-muted)' }} />
                  <span className="text-sm font-mono font-medium" style={{ color: 'var(--foreground-muted)' }}>{entry.streak}d</span>
                </div>
                <div className="text-right">
                  <span className="text-sm font-mono font-medium" style={{ color: 'var(--foreground-muted)' }}>{entry.questsCompleted}</span>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Note */}
      <p className="text-xs text-center mt-6" style={{ color: 'var(--foreground-muted)' }}>
        Simulated competitors. Leaderboard resets weekly.
      </p>
    </div>
  );
}
