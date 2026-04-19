import type { StatCategory, QuestCategory } from './game-types';

export interface SkillBranch {
  id: string;
  name: string;
  stat: StatCategory;
  color: string;
  description: string;
  nodes: SkillNode[];
}

export interface SkillNode {
  id: string;
  name: string;
  description: string;
  cost: number;
  levelRequired: number;
  bonus: { stat: StatCategory; amount: number } | null;
  icon: string;
}

export const SKILL_BRANCHES: SkillBranch[] = [
  {
    id: 'warrior',
    name: 'Warrior Path',
    stat: 'fitness',
    color: '#ef4444',
    description: 'Physical training, endurance, and iron will.',
    nodes: [
      { id: 'w1', name: 'Iron Grip', description: 'Strength +5 permanently', cost: 100, levelRequired: 5, bonus: { stat: 'fitness', amount: 5 }, icon: 'dumbbell' },
      { id: 'w2', name: 'Endurance', description: 'Streak recovery bonus', cost: 200, levelRequired: 8, bonus: null, icon: 'heart' },
      { id: 'w3', name: 'Second Wind', description: 'XP gain +10% on fitness', cost: 300, levelRequired: 12, bonus: null, icon: 'zap' },
      { id: 'w4', name: 'Titan', description: 'Strength +15 permanently', cost: 500, levelRequired: 18, bonus: { stat: 'fitness', amount: 15 }, icon: 'shield' },
    ],
  },
  {
    id: 'sage',
    name: 'Sage Path',
    stat: 'study',
    color: '#3b82f6',
    description: 'Deep knowledge, learning speed, and mental clarity.',
    nodes: [
      { id: 's1', name: 'Quick Study', description: 'Study XP +20%', cost: 100, levelRequired: 5, bonus: null, icon: 'book' },
      { id: 's2', name: 'Photographic Memory', description: 'Wisdom +5 permanently', cost: 200, levelRequired: 8, bonus: { stat: 'study', amount: 5 }, icon: 'brain' },
      { id: 's3', name: 'Deep Focus', description: 'Productivity XP +15%', cost: 300, levelRequired: 12, bonus: null, icon: 'target' },
      { id: 's4', name: 'Oracle', description: 'Wisdom +15 permanently', cost: 500, levelRequired: 18, bonus: { stat: 'study', amount: 15 }, icon: 'eye' },
    ],
  },
  {
    id: 'diplomat',
    name: 'Diplomat Path',
    stat: 'social',
    color: '#a855f7',
    description: 'Connection, influence, and social charisma.',
    nodes: [
      { id: 'd1', name: 'First Impression', description: 'Social XP +20%', cost: 100, levelRequired: 5, bonus: null, icon: 'users' },
      { id: 'd2', name: 'Charmer', description: 'Charisma +5 permanently', cost: 200, levelRequired: 8, bonus: { stat: 'social', amount: 5 }, icon: 'star' },
      { id: 'd3', name: 'Network', description: 'Social XP +25%', cost: 300, levelRequired: 12, bonus: null, icon: 'link' },
      { id: 'd4', name: 'Emissary', description: 'Charisma +15 permanently', cost: 500, levelRequired: 18, bonus: { stat: 'social', amount: 15 }, icon: 'crown' },
    ],
  },
  {
    id: 'architect',
    name: 'Architect Path',
    stat: 'productivity',
    color: '#22c55e',
    description: 'Systems, efficiency, and relentless execution.',
    nodes: [
      { id: 'a1', name: 'Planner', description: 'Productivity XP +20%', cost: 100, levelRequired: 5, bonus: null, icon: 'layout' },
      { id: 'a2', name: 'Executor', description: 'Focus +5 permanently', cost: 200, levelRequired: 8, bonus: { stat: 'productivity', amount: 5 }, icon: 'check' },
      { id: 'a3', name: 'Multiplier', description: 'All XP +10%', cost: 400, levelRequired: 15, bonus: null, icon: 'layers' },
      { id: 'a4', name: 'Grand Architect', description: 'Focus +15 permanently', cost: 500, levelRequired: 18, bonus: { stat: 'productivity', amount: 15 }, icon: 'building' },
    ],
  },
];

export const SUGGESTED_QUESTS: Omit<import('./game-types').Quest, 'id' | 'completed' | 'completedAt' | 'createdAt' | 'order'>[] = [
  { title: 'Morning jog or stretches', category: 'fitness', xpReward: 20, recurring: 'daily', description: 'Start the day with movement.' },
  { title: 'Read for 20 minutes', category: 'study', xpReward: 25, recurring: 'daily', description: 'Expand your knowledge.' },
  { title: 'Call or text a friend', category: 'social', xpReward: 15, recurring: 'daily', description: 'Maintain your connections.' },
  { title: 'One focused work block (45 min)', category: 'productivity', xpReward: 30, recurring: 'daily', description: 'Deep work, no distractions.' },
  { title: 'Cold shower (2 min)', category: 'fitness', xpReward: 15, recurring: 'daily', description: 'Build mental resilience.' },
  { title: 'Learn one new concept', category: 'study', xpReward: 20, recurring: 'daily', description: 'One new thing per day.' },
  { title: 'Compliment someone genuinely', category: 'social', xpReward: 10, recurring: 'daily', description: 'Spread positivity.' },
  { title: 'Inbox zero', category: 'productivity', xpReward: 15, recurring: 'daily', description: 'Clear the mental clutter.' },
  { title: 'Write 500 words', category: 'study', xpReward: 30, recurring: 'daily', description: 'Journal, blog, or creative writing.' },
  { title: 'Plan tomorrow today', category: 'productivity', xpReward: 15, recurring: 'daily', description: 'End the day with a plan.' },
  { title: 'No phone for 2 hours', category: 'productivity', xpReward: 25, recurring: 'daily', description: 'Reclaim your attention.' },
  { title: 'Cook a healthy meal', category: 'fitness', xpReward: 20, recurring: 'daily', description: 'Fuel your body right.' },
  { title: 'Meditate for 10 minutes', category: 'study', xpReward: 20, recurring: 'daily', description: 'Clear the mind.' },
  { title: 'Reach out to someone you have not talked to in a while', category: 'social', xpReward: 30, recurring: 'weekly', description: 'Reconnect with someone.' },
  { title: 'Try a new recipe', category: 'fitness', xpReward: 15, recurring: 'weekly', description: 'Expand your cooking skills.' },
];

export function getSuggestedQuest(lowStat: StatCategory | null) {
  if (lowStat) {
    const fromStat = SUGGESTED_QUESTS.filter((q) => q.category === lowStat);
    if (fromStat.length > 0) {
      return fromStat[Math.floor(Math.random() * fromStat.length)];
    }
  }
  return SUGGESTED_QUESTS[Math.floor(Math.random() * SUGGESTED_QUESTS.length)];
}
