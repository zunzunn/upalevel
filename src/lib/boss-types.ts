import type { StatCategory } from './game-types';

export interface Boss {
  id: string;
  name: string;
  title: string;
  description: string;
  maxHp: number;
  currentHp: number;
  xpReward: number;
  statBonus: StatCategory;
  bonusAmount: number;
  flavorText: string;
  defeatedFlavor: string;
  tier: 1 | 2 | 3;
  appearance: 'beast' | 'specter' | 'golem' | 'dragon';
}

export interface BossState {
  activeBoss: Boss | null;
  defeatedBosses: string[];
  lastBossSpawned: string | null;
}

const WEEKLY_BOSSES: Omit<Boss, 'currentHp'>[] = [
  {
    id: 'sloth-beast',
    name: 'The Sloth Beast',
    title: 'Procrastination Incarnate',
    description: 'A lethargic horror that lulls you into inaction. Its gaze slows time itself.',
    maxHp: 100,
    xpReward: 500,
    statBonus: 'productivity',
    bonusAmount: 10,
    flavorText: 'The Sloth Beast awakens. Every quest you complete wounds it.',
    defeatedFlavor: 'The Sloth Beast retreats into the shadows, defeated.',
    tier: 1,
    appearance: 'beast',
  },
  {
    id: 'doubt-specter',
    name: 'Doubt Specter',
    title: 'Whisper of Insecurity',
    description: 'A translucent apparition that feeds on your second thoughts. It questions everything.',
    maxHp: 150,
    xpReward: 750,
    statBonus: 'social',
    bonusAmount: 8,
    flavorText: 'The Doubt Specter materializes. Each completed quest banishes a whisper.',
    defeatedFlavor: 'The Specter dissolves into silence. You trusted yourself.',
    tier: 2,
    appearance: 'specter',
  },
  {
    id: 'chaos-golem',
    name: 'Chaos Golem',
    title: 'Disruption Engine',
    description: 'A towering construct of broken routines and scattered focus. It shatters your plans.',
    maxHp: 200,
    xpReward: 1000,
    statBonus: 'fitness',
    bonusAmount: 10,
    flavorText: 'The Chaos Golem rises. Only consistent action can break its form.',
    defeatedFlavor: 'The Golem crumbles into dust. Your discipline holds.',
    tier: 2,
    appearance: 'golem',
  },
  {
    id: 'void-dragon',
    name: 'Void Dragon',
    title: 'The Great Apathy',
    description: 'The final boss. A massive dragon of indifference that has claimed countless heroes. Only the strongest survive this encounter.',
    maxHp: 300,
    xpReward: 2500,
    statBonus: 'study',
    bonusAmount: 15,
    flavorText: 'The Void Dragon descends. This is the ultimate test.',
    defeatedFlavor: 'The Void Dragon falls. You have conquered apathy itself.',
    tier: 3,
    appearance: 'dragon',
  },
];

export function getWeeklyBoss(weekStart: Date): Boss {
  const weekNum = Math.floor(weekStart.getTime() / (7 * 24 * 60 * 60 * 1000));
  const bossIndex = weekNum % WEEKLY_BOSSES.length;
  const template = WEEKLY_BOSSES[bossIndex];
  return {
    ...template,
    currentHp: template.maxHp,
  };
}

export function dealDamageToBoss(boss: Boss, damage: number): Boss {
  return {
    ...boss,
    currentHp: Math.max(0, boss.currentHp - damage),
  };
}
