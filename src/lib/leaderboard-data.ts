import type { GameState } from './game-types';

export interface LeaderboardEntry {
  rank: number;
  name: string;
  level: number;
  streak: number;
  questsCompleted: number;
  totalXp: number;
  isUser: boolean;
}

// Realistic fictional adventurers
const FICTIONAL_HEROES: Omit<LeaderboardEntry, 'rank' | 'isUser'>[] = [
  { name: 'Mira Voss', level: 14, streak: 21, questsCompleted: 187, totalXp: 6200 },
  { name: 'Caleb Storm', level: 12, streak: 8, questsCompleted: 143, totalXp: 5100 },
  { name: 'Sasha Kline', level: 11, streak: 15, questsCompleted: 129, totalXp: 4600 },
  { name: 'Thaddeus Marsh', level: 10, streak: 3, questsCompleted: 98, totalXp: 3900 },
  { name: 'Lena Okonkwo', level: 9, streak: 12, questsCompleted: 87, totalXp: 3400 },
  { name: 'Felix Duran', level: 8, streak: 5, questsCompleted: 76, totalXp: 2900 },
  { name: 'Ingrid Holt', level: 7, streak: 2, questsCompleted: 64, totalXp: 2400 },
  { name: 'Ren Nakamura', level: 6, streak: 4, questsCompleted: 52, totalXp: 1900 },
  { name: 'Orla Byrne', level: 5, streak: 1, questsCompleted: 41, totalXp: 1500 },
  { name: 'Dante Reyes', level: 4, streak: 0, questsCompleted: 33, totalXp: 1100 },
  { name: 'Yuna Patel', level: 3, streak: 2, questsCompleted: 22, totalXp: 750 },
  { name: 'Brock Ellis', level: 2, streak: 1, questsCompleted: 14, totalXp: 420 },
];

export function buildLeaderboard(state: GameState, weekStart: Date): LeaderboardEntry[] {
  const userEntry: Omit<LeaderboardEntry, 'rank'> = {
    name: state.character?.name ?? 'You',
    level: state.character?.level ?? 1,
    streak: state.character?.streak ?? 0,
    questsCompleted: state.quests.filter((q) => q.completed).length,
    totalXp: state.character?.totalXpEarned ?? 0,
    isUser: true,
  };

  const combined = [userEntry, ...FICTIONAL_HEROES];
  combined.sort((a, b) => {
    if (b.totalXp !== a.totalXp) return b.totalXp - a.totalXp;
    if (b.streak !== a.streak) return b.streak - a.streak;
    return b.questsCompleted - a.questsCompleted;
  });

  return combined.map((entry, i) => ({ ...entry, rank: i + 1 }));
}

export function getWeekKey(weekStart: Date): string {
  return weekStart.toISOString().split('T')[0];
}
