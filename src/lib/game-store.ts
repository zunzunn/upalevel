import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Character, Quest, XpGainEvent, StatCategory, GameState } from './game-types';
import { STAT_CONFIGS, getLevelFromXp, getXpForLevel } from './game-types';
import { defaultQuests } from './quests-data';
import { getWeeklyBoss, dealDamageToBoss, type Boss } from './boss-types';

interface GameStore extends GameState {
  // Character actions
  createCharacter: (name: string, avatarId: number, startingStats: Record<StatCategory, number>) => void;
  addXp: (amount: number, source: string) => { leveledUp: boolean; newLevel: number };
  updateStat: (stat: StatCategory, amount: number) => void;
  incrementStreak: () => void;
  resetStreak: () => void;

  // Quest actions
  addQuest: (quest: Omit<Quest, 'id' | 'completed' | 'completedAt' | 'createdAt' | 'order'>) => void;
  completeQuest: (id: string) => void;
  deleteQuest: (id: string) => void;
  reorderQuests: (quests: Quest[]) => void;

  // Theme
  setTheme: (theme: 'dark' | 'light') => void;

  // Sound
  setSoundEnabled: (enabled: boolean) => void;
  soundEnabled: boolean;

  // Boss battle
  activeBoss: Boss | null;
  defeatedBosses: string[];
  dealDamage: (damage: number) => void;
  spawnBoss: () => void;
  dismissBoss: () => void;

  // Reset
  resetGame: () => void;
}

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function getWeekStart(): Date {
  const now = new Date();
  const day = now.getDay();
  const diff = now.getDate() - day + (day === 0 ? -6 : 1);
  return new Date(now.setDate(diff));
}

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => ({
      character: null,
      quests: [],
      xpHistory: [],
      isOnboarded: false,
      theme: 'dark',
      soundEnabled: true,
      activeBoss: null,
      defeatedBosses: [],

      createCharacter: (name, avatarId, startingStats) => {
        const stats = Object.fromEntries(
          Object.entries(STAT_CONFIGS).map(([key, config]) => [
            key,
            { ...config, current: startingStats[key as StatCategory] ?? 10 },
          ])
        ) as Character['stats'];

        const character: Character = {
          name,
          avatarId,
          level: 1,
          xp: 0,
          xpToNextLevel: getXpForLevel(2),
          stats,
          streak: 0,
          lastActiveDate: null,
          totalXpEarned: 0,
          createdAt: new Date().toISOString(),
        };

        set({
          character,
          quests: defaultQuests(),
          isOnboarded: true,
          activeBoss: getWeeklyBoss(getWeekStart()),
        });
      },

      addXp: (amount, source) => {
        const state = get();
        if (!state.character) return { leveledUp: false, newLevel: 1 };

        const newTotalXp = state.character.totalXpEarned + amount;
        const newLevel = getLevelFromXp(newTotalXp);
        const leveledUp = newLevel > state.character.level;
        const newXpToNext = getXpForLevel(newLevel + 1) - getXpForLevel(newLevel);

        const event: XpGainEvent = { amount, source, timestamp: Date.now() };

        set({
          character: {
            ...state.character,
            xp: newTotalXp,
            level: newLevel,
            xpToNextLevel: newXpToNext,
            totalXpEarned: newTotalXp,
          },
          xpHistory: [event, ...state.xpHistory].slice(0, 50),
        });

        return { leveledUp, newLevel };
      },

      updateStat: (stat, amount) => {
        const state = get();
        if (!state.character) return;

        const current = state.character.stats[stat].current;
        const max = state.character.stats[stat].max;
        const updated = Math.min(max, Math.max(0, current + amount));

        set({
          character: {
            ...state.character,
            stats: {
              ...state.character.stats,
              [stat]: { ...state.character.stats[stat], current: updated },
            },
          },
        });
      },

      incrementStreak: () => {
        const state = get();
        if (!state.character) return;

        set({
          character: {
            ...state.character,
            streak: state.character.streak + 1,
            lastActiveDate: new Date().toISOString().split('T')[0],
          },
        });
      },

      resetStreak: () => {
        const state = get();
        if (!state.character) return;

        set({
          character: {
            ...state.character,
            streak: 0,
          },
        });
      },

      addQuest: (quest) => {
        const state = get();
        const newQuest: Quest = {
          ...quest,
          id: generateId(),
          completed: false,
          completedAt: null,
          createdAt: new Date().toISOString(),
          order: state.quests.length,
        };
        set({ quests: [...state.quests, newQuest] });
      },

      completeQuest: (id) => {
        const state = get();
        const quests = state.quests.map((q) =>
          q.id === id ? { ...q, completed: true, completedAt: new Date().toISOString() } : q
        );

        // If there's an active boss, deal damage too
        if (state.activeBoss && state.activeBoss.currentHp > 0) {
          const damage = Math.floor(state.activeBoss.maxHp / 10);
          const updatedBoss = dealDamageToBoss(state.activeBoss, damage);

          if (updatedBoss.currentHp <= 0) {
            // Boss defeated!
            const xpGain = state.addXp(updatedBoss.xpReward, `Defeated: ${updatedBoss.name}`);
            set({
              quests,
              activeBoss: null,
              defeatedBosses: [...state.defeatedBosses, updatedBoss.id],
            });
            return;
          }

          set({ quests, activeBoss: updatedBoss });
          return;
        }

        set({ quests });
      },

      deleteQuest: (id) => {
        set({ quests: get().quests.filter((q) => q.id !== id) });
      },

      reorderQuests: (quests) => {
        set({ quests });
      },

      setTheme: (theme) => set({ theme }),

      setSoundEnabled: (enabled) => set({ soundEnabled: enabled }),

      dealDamage: (damage) => {
        const state = get();
        if (!state.activeBoss) return;

        const updatedBoss = dealDamageToBoss(state.activeBoss, damage);

        if (updatedBoss.currentHp <= 0) {
          state.addXp(updatedBoss.xpReward, `Defeated: ${updatedBoss.name}`);
          set({
            activeBoss: null,
            defeatedBosses: [...state.defeatedBosses, updatedBoss.id],
          });
          return;
        }

        set({ activeBoss: updatedBoss });
      },

      spawnBoss: () => {
        set({ activeBoss: getWeeklyBoss(getWeekStart()) });
      },

      dismissBoss: () => {
        set({ activeBoss: null });
      },

      resetGame: () =>
        set({
          character: null,
          quests: [],
          xpHistory: [],
          isOnboarded: false,
          activeBoss: null,
          defeatedBosses: [],
        }),
    }),
    {
      name: 'life-gamifier-v1',
    }
  )
);
