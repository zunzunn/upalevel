'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/lib/game-store';
import type { StatCategory, Quest } from '@/lib/game-types';
import { LevelUp } from '@/components/level-up';
import { XpFloat } from '@/components/xp-float';
import { BossBattle } from '@/components/boss-battle';
import { PixelAvatar } from '@/components/avatar-display';
import { playSound } from '@/lib/sound';
import {
  Dumbbell, BookOpen, Users, Zap,
  Flame, Plus, Check, ChevronRight, Clock, Skull, Volume2, VolumeX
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

const BOSS_COLORS = {
  beast: '#ef4444',
  specter: '#a855f7',
  golem: '#6b7280',
  dragon: '#f59e0b',
};

const STATS: StatCategory[] = ['fitness', 'study', 'social', 'productivity'];

export default function DashboardPage() {
  const {
    character,
    quests,
    addXp,
    updateStat,
    completeQuest,
    incrementStreak,
    addQuest,
    activeBoss,
    dealDamage,
    soundEnabled,
    setSoundEnabled,
  } = useGameStore();

  const [showLevelUp, setShowLevelUp] = useState(false);
  const [leveledTo, setLeveledTo] = useState(1);
  const [xpFloat, setXpFloat] = useState<{ amount: number; id: number } | null>(null);
  const [showLog, setShowLog] = useState(false);
  const [logCategory, setLogCategory] = useState<StatCategory>('fitness');
  const [logNote, setLogNote] = useState('');
  const [showQuestForm, setShowQuestForm] = useState(false);
  const [newQuestTitle, setNewQuestTitle] = useState('');
  const [newQuestCategory, setNewQuestCategory] = useState<StatCategory>('fitness');
  const [newQuestXp, setNewQuestXp] = useState(20);

  useEffect(() => {
    if (!character) return;
    const today = new Date().toISOString().split('T')[0];
    if (character.lastActiveDate !== today) {
      incrementStreak();
    }
  }, []);

  function triggerXp(amount: number) {
    setXpFloat({ amount, id: Date.now() });
  }

  function handleLogXp() {
    const xp = 15;
    if (soundEnabled) playSound('xp');
    const { leveledUp, newLevel } = addXp(xp, `Logged: ${logCategory}`);
    updateStat(logCategory, 2);
    triggerXp(xp);
    if (leveledUp) {
      if (soundEnabled) playSound('levelup');
      setLeveledTo(newLevel);
      setTimeout(() => setShowLevelUp(true), 1200);
    }
    setLogNote('');
    setShowLog(false);
  }

  function handleCompleteQuest(quest: Quest) {
    if (soundEnabled) playSound('questComplete');
    completeQuest(quest.id);
    triggerXp(quest.xpReward);
  }

  function handleAddQuest() {
    if (!newQuestTitle.trim()) return;
    addQuest({
      title: newQuestTitle.trim(),
      description: '',
      category: newQuestCategory,
      xpReward: newQuestXp,
      recurring: 'daily',
    });
    setNewQuestTitle('');
    setShowQuestForm(false);
  }

  function handleBossDamage(damage: number) {
    if (soundEnabled) playSound('strike');
    dealDamage(damage);
    triggerXp(Math.floor(damage / 5));
  }

  if (!character) {
    return (
      <div className="flex items-center justify-center min-h-[100dvh]">
        <div className="w-8 h-8 rounded-full shimmer" />
      </div>
    );
  }

  const activeQuests = quests.filter((q) => !q.completed).slice(0, 5);
  const completedCount = quests.filter((q) => q.completed).length;
  const xpProgress = (character.xp / (character.xp + character.xpToNextLevel)) * 100;
  const streakMilestone = character.streak % 7 === 0 && character.streak > 0;

  return (
    <div className="min-h-[100dvh] p-4 md:p-6 pb-24 md:pb-6" style={{ background: 'var(--bg)' }}>
      <AnimatePresence>
        {xpFloat && (
          <XpFloat
            key={xpFloat.id}
            amount={xpFloat.amount}
            onComplete={() => setXpFloat(null)}
          />
        )}
        {showLevelUp && (
          <LevelUp level={leveledTo} onClose={() => setShowLevelUp(false)} />
        )}
        {activeBoss && activeBoss.currentHp > 0 && (
          <BossBattle boss={activeBoss} onDamage={handleBossDamage} onClose={() => {}} />
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold font-display tracking-tight" style={{ color: 'var(--foreground)' }}>
            Welcome back, {character.name}
          </h1>
          <p className="text-sm mt-1" style={{ color: 'var(--foreground-muted)' }}>
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </p>
        </div>
        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          className="p-2 rounded-xl transition-colors"
          style={{ background: 'var(--surface)' }}
          aria-label={soundEnabled ? 'Mute sounds' : 'Enable sounds'}
        >
          {soundEnabled ? (
            <Volume2 className="w-4 h-4" style={{ color: 'var(--foreground-muted)' }} />
          ) : (
            <VolumeX className="w-4 h-4" style={{ color: 'var(--foreground-muted)' }} />
          )}
        </button>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Left: Character Panel */}
        <div className="game-card p-5 flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <PixelAvatar character={character} size="md" showGlow />
            <div>
              <p className="text-xs font-medium uppercase tracking-widest mb-1" style={{ color: 'var(--foreground-muted)' }}>
                Level
              </p>
              <p className="text-4xl font-bold font-display" style={{ color: 'var(--accent)' }}>
                {character.level}
              </p>
              <p className="text-xs font-medium mt-1" style={{ color: 'var(--foreground-muted)' }}>
                {character.name} the Bold
              </p>
            </div>
          </div>

          {/* XP Bar */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium" style={{ color: 'var(--foreground-muted)' }}>XP</span>
              <span className="font-mono font-medium" style={{ color: 'var(--accent)' }}>
                {character.xp} / {character.xp + character.xpToNextLevel}
              </span>
            </div>
            <div className="xp-bar">
              <motion.div
                className="xp-bar-fill"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(xpProgress, 100)}%` }}
                transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
              />
            </div>
          </div>

          {/* Streak */}
          <div className="flex items-center gap-3 p-3 rounded-xl" style={{ background: 'var(--surface-raised)' }}>
            <motion.div animate={streakMilestone ? { scale: [1, 1.3, 1] } : {}} transition={{ duration: 0.5 }}>
              <Flame className="w-6 h-6" style={{ color: character.streak > 0 ? '#f59e0b' : 'var(--foreground-muted)' }} strokeWidth={1.5} />
            </motion.div>
            <div>
              <p className="text-xs font-medium" style={{ color: 'var(--foreground-muted)' }}>Daily Streak</p>
              <p className="text-xl font-bold font-display" style={{ color: 'var(--accent)' }}>
                {character.streak} {character.streak === 1 ? 'day' : 'days'}
              </p>
            </div>
            {streakMilestone && (
              <span className="ml-auto text-xs font-bold px-2 py-1 rounded-lg" style={{ background: 'var(--accent)', color: '#0f0f13' }}>
                MILESTONE
              </span>
            )}
          </div>

          {/* Weekly Boss Preview */}
          {activeBoss && activeBoss.currentHp > 0 && (
            <button
              onClick={() => {}}
              className="flex items-center gap-3 p-3 rounded-xl transition-all cursor-pointer"
              style={{
                background: `${BOSS_COLORS[activeBoss.appearance]}10`,
                border: `1px solid ${BOSS_COLORS[activeBoss.appearance]}30`,
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: `${BOSS_COLORS[activeBoss.appearance]}20` }}
              >
                <Skull className="w-5 h-5" style={{ color: BOSS_COLORS[activeBoss.appearance] }} strokeWidth={1.5} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate" style={{ color: BOSS_COLORS[activeBoss.appearance] }}>
                  {activeBoss.name}
                </p>
                <p className="text-xs" style={{ color: 'var(--foreground-muted)' }}>
                  HP: {activeBoss.currentHp}/{activeBoss.maxHp}
                </p>
              </div>
              <div className="w-20 h-2 rounded-full overflow-hidden" style={{ background: 'var(--surface)' }}>
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: BOSS_COLORS[activeBoss.appearance] }}
                  animate={{ width: `${(activeBoss.currentHp / activeBoss.maxHp) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>
            </button>
          )}
        </div>

        {/* Center: Quest List */}
        <div className="md:col-span-1 game-card p-5 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold font-display" style={{ color: 'var(--foreground)' }}>
              Today&apos;s Quests
            </h2>
            <span className="text-xs font-medium px-2 py-1 rounded-lg" style={{ background: 'var(--surface-raised)', color: 'var(--foreground-muted)' }}>
              {completedCount} done
            </span>
          </div>

          <div className="flex flex-col gap-2">
            <AnimatePresence>
              {activeQuests.length === 0 ? (
                <div className="py-8 text-center">
                  <Clock className="w-8 h-8 mx-auto mb-3" style={{ color: 'var(--foreground-muted)' }} />
                  <p className="text-sm" style={{ color: 'var(--foreground-muted)' }}>
                    All quests complete. Add more?
                  </p>
                </div>
              ) : (
                activeQuests.map((quest, i) => (
                  <motion.div
                    key={quest.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10, height: 0 }}
                    transition={{ delay: i * 0.05, type: 'spring', stiffness: 400, damping: 30 }}
                    className="flex items-center gap-3 p-3 rounded-xl cursor-pointer"
                    style={{ background: 'var(--surface-raised)' }}
                    onClick={() => handleCompleteQuest(quest)}
                  >
                    <div
                      className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                      style={{ background: 'var(--surface)', border: `1px solid ${STAT_COLORS[quest.category as StatCategory] || 'var(--border)'}` }}
                    >
                      {(() => {
                        const cat = quest.category as StatCategory;
                        if (STATS.includes(cat)) {
                          const Icon = STAT_ICONS[cat];
                          return <Icon className="w-4 h-4" style={{ color: STAT_COLORS[cat] }} strokeWidth={2} />;
                        }
                        return <Zap className="w-4 h-4" style={{ color: 'var(--accent)' }} strokeWidth={2} />;
                      })()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate" style={{ color: 'var(--foreground)' }}>{quest.title}</p>
                      <p className="text-xs" style={{ color: 'var(--foreground-muted)' }}>+{quest.xpReward} XP</p>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <span className="text-xs font-mono font-medium" style={{ color: STAT_COLORS[quest.category as StatCategory] || 'var(--accent)' }}>
                        +{quest.xpReward}
                      </span>
                      <motion.div
                        className="w-6 h-6 rounded-full flex items-center justify-center"
                        style={{ background: 'var(--accent)' }}
                        whileTap={{ scale: 0.85 }}
                      >
                        <Check className="w-3.5 h-3.5 text-[#0f0f13]" strokeWidth={3} />
                      </motion.div>
                    </div>
                  </motion.div>
                ))
              )}
            </AnimatePresence>
          </div>

          <div className="flex gap-2">
            <button onClick={() => setShowQuestForm(!showQuestForm)} className="btn-ghost flex-1 py-2.5 text-sm flex items-center justify-center gap-2">
              <Plus className="w-4 h-4" />
              Add Quest
            </button>
            <a href="/quests" className="btn-ghost py-2.5 text-sm px-3 flex items-center">
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>

          <AnimatePresence>
            {showQuestForm && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="flex flex-col gap-3 overflow-hidden"
              >
                <input
                  type="text"
                  value={newQuestTitle}
                  onChange={(e) => setNewQuestTitle(e.target.value)}
                  placeholder="Quest name..."
                  className="w-full px-3 py-2.5 text-sm rounded-xl border outline-none"
                  style={{ background: 'var(--surface-raised)', borderColor: 'var(--border)', color: 'var(--foreground)' }}
                />
                <div className="flex gap-2 flex-wrap">
                  {STATS.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setNewQuestCategory(cat)}
                      className="px-3 py-1.5 text-xs font-medium rounded-lg transition-all"
                      style={{
                        background: newQuestCategory === cat ? STAT_COLORS[cat] : 'var(--surface-raised)',
                        color: newQuestCategory === cat ? '#0f0f13' : 'var(--foreground-muted)',
                        border: `1px solid ${newQuestCategory === cat ? STAT_COLORS[cat] : 'var(--border)'}`,
                      }}
                    >
                      {STAT_NAMES[cat]}
                    </button>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={newQuestXp}
                    onChange={(e) => setNewQuestXp(Number(e.target.value))}
                    min={5} max={100}
                    className="w-20 px-3 py-2 text-sm rounded-xl border outline-none font-mono"
                    style={{ background: 'var(--surface-raised)', borderColor: 'var(--border)', color: 'var(--foreground)' }}
                  />
                  <button onClick={handleAddQuest} className="btn-primary flex-1 py-2 text-sm">Create</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right: Stats + Quick Log */}
        <div className="flex flex-col gap-4">
          {/* Stats */}
          <div className="game-card p-5 flex flex-col gap-4">
            <h2 className="text-base font-bold font-display" style={{ color: 'var(--foreground)' }}>Stats</h2>
            <div className="flex flex-col gap-4">
              {STATS.map((stat) => {
                const Icon = STAT_ICONS[stat];
                const value = character.stats[stat].current;
                const max = character.stats[stat].max;
                const pct = (value / max) * 100;
                return (
                  <div key={stat} className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4" style={{ color: STAT_COLORS[stat] }} strokeWidth={2} />
                        <span className="text-sm font-medium" style={{ color: 'var(--foreground)' }}>{STAT_NAMES[stat]}</span>
                      </div>
                      <span className="text-sm font-mono font-medium" style={{ color: STAT_COLORS[stat] }}>{value}</span>
                    </div>
                    <div className="stat-bar">
                      <motion.div
                        className="stat-bar-fill"
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
                        style={{ background: STAT_COLORS[stat] }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Log */}
          <div className="game-card p-5 flex flex-col gap-4">
            <h2 className="text-base font-bold font-display" style={{ color: 'var(--foreground)' }}>Quick Log</h2>
            <AnimatePresence mode="wait">
              {!showLog ? (
                <motion.button
                  key="open-log"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setShowLog(true)}
                  className="btn-primary py-3 text-sm"
                >
                  Log an Action
                </motion.button>
              ) : (
                <motion.div
                  key="log-form"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex flex-col gap-3"
                >
                  <div className="flex gap-2 flex-wrap">
                    {STATS.map((cat) => {
                      const Icon = STAT_ICONS[cat];
                      return (
                        <button
                          key={cat}
                          onClick={() => setLogCategory(cat)}
                          className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all"
                          style={{
                            background: logCategory === cat ? STAT_COLORS[cat] : 'var(--surface-raised)',
                            color: logCategory === cat ? '#0f0f13' : 'var(--foreground-muted)',
                            border: `1px solid ${logCategory === cat ? STAT_COLORS[cat] : 'var(--border)'}`,
                          }}
                        >
                          <Icon className="w-4 h-4" strokeWidth={2} />
                          {STAT_NAMES[cat]}
                        </button>
                      );
                    })}
                  </div>
                  <input
                    type="text"
                    value={logNote}
                    onChange={(e) => setLogNote(e.target.value)}
                    placeholder="What did you do? (optional)"
                    className="w-full px-3 py-2.5 text-sm rounded-xl border outline-none"
                    style={{ background: 'var(--surface-raised)', borderColor: 'var(--border)', color: 'var(--foreground)' }}
                  />
                  <div className="flex gap-2">
                    <button onClick={() => setShowLog(false)} className="btn-ghost flex-1 py-2.5 text-sm">Cancel</button>
                    <button onClick={handleLogXp} className="btn-primary flex-1 py-2.5 text-sm">+15 XP</button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
