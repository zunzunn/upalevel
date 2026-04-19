import type { Quest } from './game-types';

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function defaultQuests(): Quest[] {
  return [
    {
      id: generateId(),
      title: 'Morning stretches',
      description: 'Spend at least 10 minutes moving your body.',
      category: 'fitness',
      xpReward: 20,
      completed: false,
      completedAt: null,
      recurring: 'daily',
      createdAt: new Date().toISOString(),
      order: 0,
    },
    {
      id: generateId(),
      title: 'Read for 20 minutes',
      description: 'Pick a book, article, or course material.',
      category: 'study',
      xpReward: 25,
      completed: false,
      completedAt: null,
      recurring: 'daily',
      createdAt: new Date().toISOString(),
      order: 1,
    },
    {
      id: generateId(),
      title: 'Reach out to someone',
      description: 'Text, call, or meet with a friend or family member.',
      category: 'social',
      xpReward: 15,
      completed: false,
      completedAt: null,
      recurring: 'daily',
      createdAt: new Date().toISOString(),
      order: 2,
    },
    {
      id: generateId(),
      title: 'One focused work block',
      description: '45 minutes of uninterrupted deep work.',
      category: 'productivity',
      xpReward: 30,
      completed: false,
      completedAt: null,
      recurring: 'daily',
      createdAt: new Date().toISOString(),
      order: 3,
    },
  ];
}
