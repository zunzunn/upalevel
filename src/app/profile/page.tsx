'use client';

import { motion } from 'framer-motion';
import { useGameStore } from '@/lib/game-store';
import type { StatCategory } from '@/lib/game-types';
import { PixelAvatar } from '@/components/avatar-display';
import {
  Trophy, Flame, TrendingUp, Calendar, Star, Sword,
  Dumbbell, BookOpen, Users, Zap, Shield, Crown
} from 'lucide-react';

const STAT_ICONS: Record<StatCategory, React.ElementType> = {
  fitness: Dumbbell,
  study: BookOpen,
  social: Users,
  productivity: Zap,
};

const STAT_COLORS: Record<StatCategory, string> = {
  fitness: '#ef4444',
  study: '#3b82f6',
  social: '#a855f7',
  productivity: '#22c55e',
};

const STAT_NAMES: Record<StatCategory, string> = {
  fitness: 'Strength',
  study: 'Wisdom',
  social: 'Charisma',
  productivity: 'Focus',
};

const TITLES = [
  { minLevel: 1, title: 'Novice', icon: Shield },
  { minLevel: 5, title: 'Apprentice', icon: Shield },
  { minLevel: 10, title: 'Warrior', icon: Sword },
  { minLevel: 15, title: 'Veteran', icon: Sword },
  { minLevel: 20, title: 'Champion', icon: Crown },
];

function getTitle(level: number) {
  let current = TITLES[0];
  for (const t of TITLES) {
    if (level >= t.minLevel) current = t;
  }
  return current;
}

const ACHIEVEMENTS = [
  { id: 'first-quest', label: 'First Quest', desc: 'Complete your first quest', icon: Star, earned: false, threshold: 1 },
  { id: 'streak-7', label: 'Week Warrior', desc: 'Maintain a 7-day streak', icon: Flame, earned: false, threshold: 7 },
  { id: 'level-5', label: 'Rising Star', desc: 'Reach level 5', icon: Trophy, earned: false, threshold: 5 },
  { id: 'level-10', label: 'Seasoned Hero', desc: 'Reach level 10', icon: Trophy, earned: false, threshold: 10 },
  { id: 'all-stats', label: 'Well Rounded', desc: 'Get all stats above 50', icon: Shield, earned: false, threshold: 4 },
];

export default function ProfilePage() {
  const { character, quests, xpHistory, resetGame } = useGameStore();

  if (!character) {
    return (
      <div className="flex items-center justify-center min-h-[100dvh]">
        <div className="w-8 h-8 rounded-full shimmer" />
      </div>
    );
  }

  const title = getTitle(character.level);
  const TitleIcon = title.icon;
  const completedQuests = quests.filter((q) => q.completed);
  const totalQuests = quests.length;
  const questCompletionRate = totalQuests > 0 ? Math.round((completedQuests.length / totalQuests) * 100) : 0;

  const earnedAchievements = ACHIEVEMENTS.map((a) => {
    let earned = false;
    if (a.id === 'first-quest') earned = completedQuests.length >= a.threshold;
    if (a.id === 'streak-7') earned = character.streak >= a.threshold;
    if (a.id === 'level-5') earned = character.level >= a.threshold;
    if (a.id === 'level-10') earned = character.level >= a.threshold;
    if (a.id === 'all-stats') earned = Object.values(character.stats).every((s) => s.current >= 50);
    return { ...a, earned };
  });

  const daysSinceCreation = Math.ceil((Date.now() - new Date(character.createdAt).getTime()) / (1000 * 60 * 60 * 24));

  return (
    <div className="min-h-[100dvh] p-4 md:p-6 pb-24 md:pb-6" style={{ background: 'var(--bg)' }}>
      {/* Hero Banner */}
      <motion.div
        className="game-card p-6 mb-6 text-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      >
        {/* Pixel Avatar */}
        <motion.div
          className="mx-auto mb-4"
        >
          <PixelAvatar character={character} size="lg" showGlow />
        </motion.div>

        <div className="flex items-center justify-center gap-2 mb-1">
          <TitleIcon className="w-4 h-4" style={{ color: 'var(--accent)' }} strokeWidth={2} />
          <span className="text-sm font-medium uppercase tracking-widest" style={{ color: 'var(--accent)' }}>
            {title.title}
          </span>
        </div>
        <h1 className="text-3xl font-bold font-display tracking-tight mb-1" style={{ color: 'var(--foreground)' }}>
          {character.name}
        </h1>
        <p className="text-sm" style={{ color: 'var(--foreground-muted)' }}>
          Level {character.level} &middot; {character.totalXpEarned.toLocaleString()} total XP
        </p>

        {/* Quick stats */}
        <div className="grid grid-cols-4 gap-3 mt-6">
          {[
            { label: 'Streak', value: `${character.streak}d`, icon: Flame, color: 'var(--accent)' },
            { label: 'Quests', value: `${completedQuests.length}`, icon: Trophy, color: STAT_COLORS.fitness },
            { label: 'Completion', value: `${questCompletionRate}%`, icon: TrendingUp, color: STAT_COLORS.study },
            { label: 'Days', value: `${daysSinceCreation}`, icon: Calendar, color: STAT_COLORS.social },
          ].map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="flex flex-col items-center gap-1.5 p-3 rounded-xl" style={{ background: 'var(--surface-raised)' }}>
                <Icon className="w-4 h-4" style={{ color: stat.color }} strokeWidth={2} />
                <span className="text-lg font-bold font-mono" style={{ color: 'var(--foreground)' }}>{stat.value}</span>
                <span className="text-xs" style={{ color: 'var(--foreground-muted)' }}>{stat.label}</span>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Stat Details */}
      <div className="mb-6">
        <h2 className="text-sm font-medium uppercase tracking-widest mb-3" style={{ color: 'var(--foreground-muted)' }}>
          Character Stats
        </h2>
        <div className="game-card p-5 flex flex-col gap-5">
          {(Object.keys(STAT_NAMES) as StatCategory[]).map((stat) => {
            const Icon = STAT_ICONS[stat];
            const value = character.stats[stat].current;
            const max = character.stats[stat].max;
            return (
              <div key={stat} className="flex items-center gap-4">
                <div
                  className="w-12 h-12 shrink-0 rounded-xl flex items-center justify-center"
                  style={{ background: STAT_COLORS[stat] + '15', border: `1px solid ${STAT_COLORS[stat]}30` }}
                >
                  <Icon className="w-6 h-6" style={{ color: STAT_COLORS[stat] }} strokeWidth={1.5} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold" style={{ color: 'var(--foreground)' }}>{STAT_NAMES[stat]}</span>
                    </div>
                    <span className="font-mono font-bold text-lg" style={{ color: STAT_COLORS[stat] }}>
                      {value}<span style={{ color: 'var(--foreground-muted)', fontSize: '0.75em' }}>/{max}</span>
                    </span>
                  </div>
                  <div className="stat-bar">
                    <motion.div
                      className="stat-bar-fill"
                      initial={{ width: 0 }}
                      animate={{ width: `${(value / max) * 100}%` }}
                      transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
                      style={{ background: STAT_COLORS[stat] }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Achievements */}
      <div className="mb-6">
        <h2 className="text-sm font-medium uppercase tracking-widest mb-3" style={{ color: 'var(--foreground-muted)' }}>
          Achievements ({earnedAchievements.filter((a) => a.earned).length}/{ACHIEVEMENTS.length})
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {earnedAchievements.map((achievement, i) => {
            const Icon = achievement.icon;
            return (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="game-card p-4 flex flex-col items-center gap-2 text-center"
                style={{
                  opacity: achievement.earned ? 1 : 0.35,
                  background: achievement.earned ? 'var(--surface)' : 'var(--surface)',
                  border: achievement.earned ? '1px solid var(--accent)' : '1px solid var(--border)',
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{
                    background: achievement.earned ? 'var(--accent)' : 'var(--surface-raised)',
                  }}
                >
                  <Icon
                    className="w-6 h-6"
                    strokeWidth={1.5}
                    style={{ color: achievement.earned ? '#0f0f13' : 'var(--foreground-muted)' }}
                  />
                </div>
                <p className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>{achievement.label}</p>
                <p className="text-xs" style={{ color: 'var(--foreground-muted)' }}>{achievement.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* XP History */}
      {xpHistory.length > 0 && (
        <div className="mb-6">
          <h2 className="text-sm font-medium uppercase tracking-widest mb-3" style={{ color: 'var(--foreground-muted)' }}>
            Recent XP ({xpHistory.length} events)
          </h2>
          <div className="game-card p-4 flex flex-col gap-2">
            {xpHistory.slice(0, 10).map((event, i) => (
              <motion.div
                key={event.timestamp}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.03 }}
                className="flex items-center justify-between py-2 border-b last:border-0"
                style={{ borderColor: 'var(--border)' }}
              >
                <div>
                  <p className="text-sm" style={{ color: 'var(--foreground)' }}>{event.source}</p>
                  <p className="text-xs" style={{ color: 'var(--foreground-muted)' }}>
                    {new Date(event.timestamp).toLocaleTimeString()}
                  </p>
                </div>
                <span className="text-sm font-mono font-bold" style={{ color: 'var(--accent)' }}>
                  +{event.amount}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Danger zone */}
      <div className="border-t pt-6 mt-6" style={{ borderColor: 'var(--border)' }}>
        <button
          onClick={() => {
            if (confirm('Reset all progress? This cannot be undone.')) {
              resetGame();
            }
          }}
          className="btn-ghost w-full py-3 text-sm"
          style={{ color: '#ef4444', borderColor: '#ef444440' }}
        >
          Reset Progress
        </button>
      </div>
    </div>
  );
}
