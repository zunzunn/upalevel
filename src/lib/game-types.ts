// Core game types for Life Gamifier

export type StatCategory = 'fitness' | 'study' | 'social' | 'productivity';

export type QuestCategory = StatCategory | 'bonus';

export interface Stat {
  current: number;
  max: number;
  color: string;
  label: string;
  icon: string;
}

export interface Character {
  name: string;
  avatarId: number;
  level: number;
  xp: number;
  xpToNextLevel: number;
  stats: Record<StatCategory, Stat>;
  streak: number;
  lastActiveDate: string | null;
  totalXpEarned: number;
  createdAt: string;
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  category: QuestCategory;
  xpReward: number;
  completed: boolean;
  completedAt: string | null;
  recurring: 'daily' | 'weekly' | 'one-time';
  createdAt: string;
  order: number;
}

export interface XpGainEvent {
  amount: number;
  source: string;
  timestamp: number;
}

export interface GameState {
  character: Character | null;
  quests: Quest[];
  xpHistory: XpGainEvent[];
  isOnboarded: boolean;
  theme: 'dark' | 'light';
}

export const STAT_CONFIGS: Record<StatCategory, Omit<Stat, 'current'>> = {
  fitness: {
    max: 100,
    color: '#ef4444',
    label: 'Strength',
    icon: 'dumbbell',
  },
  study: {
    max: 100,
    color: '#3b82f6',
    label: 'Wisdom',
    icon: 'book',
  },
  social: {
    max: 100,
    color: '#a855f7',
    label: 'Charisma',
    icon: 'users',
  },
  productivity: {
    max: 100,
    color: '#22c55e',
    label: 'Focus',
    icon: 'zap',
  },
};

export const QUEST_CATEGORY_LABELS: Record<QuestCategory, string> = {
  fitness: 'Daily Training',
  study: 'Mind Forge',
  social: 'Social Quest',
  productivity: 'Deep Work',
  bonus: 'Side Quest',
};

export const LEVEL_THRESHOLDS = [
  0, 100, 250, 500, 900, 1500, 2300, 3300, 4500, 6000,
  7800, 9900, 12300, 15000, 18000, 21500, 25500, 30000, 35000, 41000,
];

export function getXpForLevel(level: number): number {
  if (level <= 0) return 0;
  if (level >= LEVEL_THRESHOLDS.length) {
    const base = LEVEL_THRESHOLDS[LEVEL_THRESHOLDS.length - 1];
    const extraLevels = level - (LEVEL_THRESHOLDS.length - 1);
    return base + extraLevels * 10000;
  }
  return LEVEL_THRESHOLDS[level - 1] ?? 0;
}

export function getLevelFromXp(totalXp: number): number {
  for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
    if (totalXp >= (LEVEL_THRESHOLDS[i] ?? 0)) return i + 1;
  }
  return 1;
}
