'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/lib/game-store';
import type { Quest, QuestCategory, StatCategory } from '@/lib/game-types';
import { QUEST_CATEGORY_LABELS } from '@/lib/game-types';
import {
  Plus, Trash2, Check, X, Dumbbell, BookOpen, Users, Zap, Star,
  Filter, Sparkles
} from 'lucide-react';
import { getSuggestedQuest } from '@/lib/skill-tree-data';
import type { StatCategory } from '@/lib/game-types';

const CATEGORY_ICONS: Record<QuestCategory, React.ElementType> = {
  fitness: Dumbbell,
  study: BookOpen,
  social: Users,
  productivity: Zap,
  bonus: Star,
};

const CATEGORY_COLORS: Record<QuestCategory, string> = {
  fitness: '#ef4444',
  study: '#3b82f6',
  social: '#a855f7',
  productivity: '#22c55e',
  bonus: '#f59e0b',
};

type FilterType = 'all' | QuestCategory;

export default function QuestsPage() {
  const { quests, addQuest, completeQuest, deleteQuest, addXp, character } = useGameStore();
  const [filter, setFilter] = useState<FilterType>('all');
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [category, setCategory] = useState<QuestCategory>('fitness');
  const [xpReward, setXpReward] = useState(20);

  const filteredQuests = filter === 'all'
    ? quests
    : quests.filter((q) => q.category === filter);

  const activeQuests = filteredQuests.filter((q) => !q.completed);
  const doneQuests = filteredQuests.filter((q) => q.completed);

  function handleSubmit() {
    if (!title.trim()) return;
    addQuest({ title: title.trim(), description: desc, category, xpReward, recurring: 'daily' });
    setTitle('');
    setDesc('');
    setCategory('fitness');
    setXpReward(20);
    setShowForm(false);
  }

  function handleSuggest() {
    // Find lowest stat to suggest targeted quest
    let lowStat: StatCategory | null = null;
    if (character) {
      const entries = Object.entries(character.stats) as [StatCategory, { current: number }][];
      entries.sort((a, b) => a[1].current - b[1].current);
      lowStat = entries[0][0];
    }
    const suggested = getSuggestedQuest(lowStat);
    setTitle(suggested.title);
    setDesc(suggested.description || '');
    setCategory(suggested.category);
    setXpReward(suggested.xpReward);
    setShowForm(true);
  }

  function handleComplete(quest: Quest) {
    completeQuest(quest.id);
    addXp(quest.xpReward, `Quest: ${quest.title}`);
  }

  const filters: FilterType[] = ['all', 'fitness', 'study', 'social', 'productivity', 'bonus'];
  const totalXpToday = quests.filter((q) => q.completed).reduce((sum, q) => sum + q.xpReward, 0);

  return (
    <div className="min-h-[100dvh] p-4 md:p-6 pb-24 md:pb-6" style={{ background: 'var(--bg)' }}>
      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold font-display tracking-tight" style={{ color: 'var(--foreground)' }}>
            Quest Journal
          </h1>
          <p className="text-sm mt-1" style={{ color: 'var(--foreground-muted)' }}>
            {quests.filter((q) => q.completed).length} of {quests.length} quests conquered &middot;{' '}
            <span style={{ color: 'var(--accent)' }}>+{totalXpToday} XP earned today</span>
          </p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setShowForm(!showForm)} className="btn-primary py-2.5 px-4 flex items-center gap-2 text-sm">
            <Plus className="w-4 h-4" />
            New Quest
          </button>
          <button onClick={handleSuggest} className="btn-ghost py-2.5 px-4 flex items-center gap-2 text-sm">
            <Sparkles className="w-4 h-4" style={{ color: 'var(--accent)' }} />
            Game Decides
          </button>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-1 -mx-1 px-1">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className="shrink-0 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 whitespace-nowrap"
            style={{
              background: filter === f ? 'var(--accent)' : 'var(--surface)',
              color: filter === f ? '#0f0f13' : 'var(--foreground-muted)',
              border: `1px solid ${filter === f ? 'var(--accent)' : 'var(--border)'}`,
            }}
          >
            {f === 'all' ? 'All' : QUEST_CATEGORY_LABELS[f]}
          </button>
        ))}
      </div>

      <AnimatePresence>
        {/* New quest form */}
        {showForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-6 overflow-hidden"
          >
            <div className="game-card p-5 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold" style={{ color: 'var(--foreground)' }}>New Quest</h3>
                <button onClick={() => setShowForm(false)} className="p-1 rounded-lg hover:bg-[var(--surface-raised)] transition-colors">
                  <X className="w-4 h-4" style={{ color: 'var(--foreground-muted)' }} />
                </button>
              </div>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Quest name..."
                className="w-full px-4 py-3 rounded-xl border outline-none text-base"
                style={{ background: 'var(--surface-raised)', borderColor: 'var(--border)', color: 'var(--foreground)' }}
                autoFocus
              />
              <input
                type="text"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                placeholder="Description (optional)"
                className="w-full px-4 py-2.5 rounded-xl border outline-none text-sm"
                style={{ background: 'var(--surface-raised)', borderColor: 'var(--border)', color: 'var(--foreground)' }}
              />
              <div className="flex gap-3 flex-wrap">
                <div className="flex-1 min-w-[120px]">
                  <label className="text-xs font-medium mb-2 block" style={{ color: 'var(--foreground-muted)' }}>Category</label>
                  <div className="flex gap-2 flex-wrap">
                    {(['fitness', 'study', 'social', 'productivity', 'bonus'] as QuestCategory[]).map((cat) => {
                      const Icon = CATEGORY_ICONS[cat];
                      return (
                        <button
                          key={cat}
                          onClick={() => setCategory(cat)}
                          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all"
                          style={{
                            background: category === cat ? CATEGORY_COLORS[cat] : 'var(--surface-raised)',
                            color: category === cat ? '#0f0f13' : 'var(--foreground-muted)',
                          }}
                        >
                          <Icon className="w-3.5 h-3.5" strokeWidth={2} />
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="w-24">
                  <label className="text-xs font-medium mb-2 block" style={{ color: 'var(--foreground-muted)' }}>XP Reward</label>
                  <input
                    type="number"
                    value={xpReward}
                    onChange={(e) => setXpReward(Number(e.target.value))}
                    min={5}
                    max={200}
                    className="w-full px-3 py-2 text-sm rounded-xl border outline-none font-mono text-center"
                    style={{ background: 'var(--surface-raised)', borderColor: 'var(--border)', color: 'var(--foreground)' }}
                  />
                </div>
              </div>
              <button onClick={handleSubmit} className="btn-primary py-3 text-sm">
                Create Quest
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Active Quests */}
      <div className="mb-8">
        <h2 className="text-sm font-medium uppercase tracking-widest mb-3" style={{ color: 'var(--foreground-muted)' }}>
          Active ({activeQuests.length})
        </h2>
        <div className="flex flex-col gap-3">
          <AnimatePresence>
            {activeQuests.length === 0 ? (
              <div className="game-card py-12 text-center">
                <p className="text-sm" style={{ color: 'var(--foreground-muted)' }}>
                  No quests in this category. Create one or clear the filter.
                </p>
              </div>
            ) : (
              activeQuests.map((quest, i) => {
                const Icon = CATEGORY_ICONS[quest.category];
                const color = CATEGORY_COLORS[quest.category];
                return (
                  <motion.div
                    key={quest.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20, height: 0 }}
                    transition={{ delay: i * 0.04, type: 'spring', stiffness: 400, damping: 30 }}
                    className="game-card p-4 flex items-start gap-4"
                  >
                    <button
                      onClick={() => handleComplete(quest)}
                      className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center mt-0.5"
                      style={{
                        background: 'var(--surface-raised)',
                        border: `2px solid ${color}`,
                      }}
                    >
                      <Icon className="w-5 h-5" style={{ color }} strokeWidth={2} />
                    </button>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold" style={{ color: 'var(--foreground)' }}>{quest.title}</p>
                      {quest.description && (
                        <p className="text-sm mt-1" style={{ color: 'var(--foreground-muted)' }}>{quest.description}</p>
                      )}
                      <div className="flex items-center gap-3 mt-2">
                        <span className="text-xs px-2 py-0.5 rounded-lg" style={{ background: 'var(--surface-raised)', color: 'var(--foreground-muted)' }}>
                          {QUEST_CATEGORY_LABELS[quest.category]}
                        </span>
                        <span className="text-xs font-mono font-medium" style={{ color: 'var(--accent)' }}>
                          +{quest.xpReward} XP
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => deleteQuest(quest.id)}
                      className="shrink-0 p-2 rounded-lg transition-colors hover:bg-[var(--surface-raised)]"
                    >
                      <Trash2 className="w-4 h-4" style={{ color: 'var(--foreground-muted)' }} />
                    </button>
                  </motion.div>
                );
              })
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Completed Quests */}
      {doneQuests.length > 0 && (
        <div>
          <h2 className="text-sm font-medium uppercase tracking-widest mb-3" style={{ color: 'var(--foreground-muted)' }}>
            Completed ({doneQuests.length})
          </h2>
          <div className="flex flex-col gap-2">
            {doneQuests.map((quest) => {
              const Icon = CATEGORY_ICONS[quest.category];
              const color = CATEGORY_COLORS[quest.category];
              return (
                <div
                  key={quest.id}
                  className="game-card p-4 flex items-center gap-4 opacity-60"
                >
                  <div className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: color + '20' }}>
                    <Check className="w-5 h-5" style={{ color }} strokeWidth={2.5} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium line-through" style={{ color: 'var(--foreground-muted)' }}>{quest.title}</p>
                  </div>
                  <span className="text-xs font-mono" style={{ color: 'var(--foreground-muted)' }}>
                    +{quest.xpReward} XP
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
