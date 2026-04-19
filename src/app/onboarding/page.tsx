'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { useGameStore } from '@/lib/game-store';
import type { StatCategory } from '@/lib/game-types';
import { AvatarPicker } from '@/components/avatar-picker';

type Step = 'name' | 'avatar' | 'stats' | 'ready';

const STATS_STEPS: StatCategory[] = ['fitness', 'study', 'social', 'productivity'];

const STAT_LABELS: Record<StatCategory, { name: string; desc: string }> = {
  fitness: { name: 'Strength', desc: 'Physical power, endurance, health' },
  study: { name: 'Wisdom', desc: 'Knowledge, learning, mental acuity' },
  social: { name: 'Charisma', desc: 'Connections, communication, empathy' },
  productivity: { name: 'Focus', desc: 'Discipline, output, deep work' },
};

const STAT_COLORS: Record<StatCategory, string> = {
  fitness: '#ef4444',
  study: '#3b82f6',
  social: '#a855f7',
  productivity: '#22c55e',
};

export default function OnboardingPage() {
  const router = useRouter();
  const createCharacter = useGameStore((s) => s.createCharacter);
  const [step, setStep] = useState<Step>('name');
  const [name, setName] = useState('');
  const [avatarId, setAvatarId] = useState(0);
  const [stats, setStats] = useState<Record<StatCategory, number>>({
    fitness: 10,
    study: 10,
    social: 10,
    productivity: 10,
  });
  const [currentStatIndex, setCurrentStatIndex] = useState(0);

  const TOTAL_POINTS = 40;
  const usedPoints = Object.values(stats).reduce((a, b) => a + b, 0) - 40;
  const remainingPoints = TOTAL_POINTS - usedPoints;

  function distributePoints(stat: StatCategory, delta: number) {
    const newValue = Math.min(25, Math.max(1, stats[stat] + delta));
    const diff = newValue - stats[stat];
    const newRemaining = remainingPoints - diff;
    if (newRemaining < 0) return;
    setStats((prev) => ({ ...prev, [stat]: newValue }));
  }

  function handleStart() {
    if (!name.trim()) return;
    createCharacter(name.trim(), avatarId, stats);
    router.push('/dashboard');
  }

  const steps: Step[] = ['name', 'avatar', 'stats', 'ready'];
  const stepIndex = steps.indexOf(step);

  return (
    <div
      className="min-h-[100dvh] flex flex-col items-center justify-center px-6 py-12"
      style={{ background: 'var(--bg)' }}
    >
      {/* Progress bar */}
      <div className="w-full max-w-md mb-12">
        <div className="flex gap-2 mb-2">
          {steps.map((s, i) => (
            <div key={s} className="h-1 flex-1 rounded-full overflow-hidden" style={{ background: 'var(--surface)' }}>
              <motion.div
                className="h-full rounded-full"
                style={{ background: 'var(--accent)' }}
                initial={{ width: '0%' }}
                animate={{ width: i <= stepIndex ? '100%' : '0%' }}
                transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
              />
            </div>
          ))}
        </div>
        <p className="text-center text-sm font-medium" style={{ color: 'var(--foreground-muted)' }}>
          Step {stepIndex + 1} of {steps.length}
        </p>
      </div>

      <AnimatePresence mode="wait">
        {/* Step 1: Name */}
        {step === 'name' && (
          <motion.div
            key="step-name"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
            className="w-full max-w-md flex flex-col items-center gap-8"
          >
            <div className="text-center">
              <h1 className="text-4xl font-bold font-display tracking-tight mb-3" style={{ color: 'var(--foreground)' }}>
                Name your adventurer
              </h1>
              <p className="text-base" style={{ color: 'var(--foreground-muted)' }}>
                Every hero needs a name. What will yours be?
              </p>
            </div>
            <div className="w-full">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && name.trim() && setStep('avatar')}
                placeholder="Enter your name..."
                maxLength={20}
                className="w-full px-5 py-4 text-lg rounded-2xl border outline-none transition-all duration-200"
                style={{
                  background: 'var(--surface)',
                  borderColor: 'var(--border)',
                  color: 'var(--foreground)',
                  fontFamily: "'Cabinet Grotesk', sans-serif",
                  fontSize: '1.25rem',
                }}
                autoFocus
              />
            </div>
            <button
              onClick={() => name.trim() && setStep('avatar')}
              className="btn-primary w-full py-4 text-base"
              style={{ fontSize: '1rem' }}
            >
              Choose Your Avatar
            </button>
          </motion.div>
        )}

        {/* Step 2: Avatar */}
        {step === 'avatar' && (
          <motion.div
            key="step-avatar"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
            className="w-full max-w-md flex flex-col items-center gap-8"
          >
            <div className="text-center">
              <h1 className="text-4xl font-bold font-display tracking-tight mb-3" style={{ color: 'var(--foreground)' }}>
                Choose your path
              </h1>
              <p className="text-base" style={{ color: 'var(--foreground-muted)' }}>
                Pick the avatar that represents your spirit.
              </p>
            </div>
            <AvatarPicker selected={avatarId} onSelect={setAvatarId} />
            <div className="flex gap-3 w-full">
              <button onClick={() => setStep('name')} className="btn-ghost flex-1 py-4 text-base">
                Back
              </button>
              <button onClick={() => setStep('stats')} className="btn-primary flex-1 py-4 text-base">
                Distribute Stats
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 3: Stats */}
        {step === 'stats' && (
          <motion.div
            key="step-stats"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.4, ease: [0.34, 1.56, 0.64, 1] }}
            className="w-full max-w-md flex flex-col items-center gap-8"
          >
            <div className="text-center">
              <h1 className="text-4xl font-bold font-display tracking-tight mb-3" style={{ color: 'var(--foreground)' }}>
                Distribute your points
              </h1>
              <p className="text-base" style={{ color: 'var(--foreground-muted)' }}>
                You have <strong style={{ color: 'var(--accent)' }}>{remainingPoints}</strong> points to allocate across your stats.
              </p>
            </div>

            <div className="w-full flex flex-col gap-5">
              {STATS_STEPS.map((stat) => (
                <div key={stat} className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ background: STAT_COLORS[stat] }}
                      />
                      <div>
                        <p className="font-semibold text-base" style={{ color: 'var(--foreground)' }}>
                          {STAT_LABELS[stat].name}
                        </p>
                        <p className="text-xs" style={{ color: 'var(--foreground-muted)' }}>
                          {STAT_LABELS[stat].desc}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => distributePoints(stat, -1)}
                        className="w-9 h-9 rounded-xl flex items-center justify-center text-xl font-bold cursor-pointer"
                        style={{
                          background: 'var(--surface)',
                          color: 'var(--foreground-muted)',
                          border: '1px solid var(--border)',
                        }}
                      >
                        -
                      </button>
                      <span
                        className="text-2xl font-bold font-mono w-10 text-center"
                        style={{ color: STAT_COLORS[stat] }}
                      >
                        {stats[stat]}
                      </span>
                      <button
                        onClick={() => distributePoints(stat, 1)}
                        className="w-9 h-9 rounded-xl flex items-center justify-center text-xl font-bold cursor-pointer"
                        style={{
                          background: 'var(--surface)',
                          color: 'var(--foreground-muted)',
                          border: '1px solid var(--border)',
                        }}
                      >
                        +
                      </button>
                    </div>
                  </div>
                  {/* Bar */}
                  <div className="stat-bar">
                    <div
                      className="stat-bar-fill"
                      style={{
                        width: `${((stats[stat] - 1) / 24) * 100}%`,
                        background: STAT_COLORS[stat],
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Points summary */}
            <div className="w-full flex gap-3">
              <button onClick={() => setStep('avatar')} className="btn-ghost flex-1 py-4 text-base">
                Back
              </button>
              <button
                onClick={() => setStep('ready')}
                className="btn-primary flex-1 py-4 text-base"
              >
                Begin Journey
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 4: Ready */}
        {step === 'ready' && (
          <motion.div
            key="step-ready"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
            className="w-full max-w-md flex flex-col items-center gap-8"
          >
            <div className="text-center">
              <h1 className="text-4xl font-bold font-display tracking-tight mb-3" style={{ color: 'var(--foreground)' }}>
                {name}, your journey begins.
              </h1>
              <p className="text-base" style={{ color: 'var(--foreground-muted)' }}>
                Complete quests, earn XP, and become the hero of your own story.
              </p>
            </div>

            {/* Summary card */}
            <div className="w-full game-card p-6 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <AvatarPicker selected={avatarId} onSelect={() => {}} compact />
                <div className="text-right">
                  <p className="text-sm font-medium" style={{ color: 'var(--foreground-muted)' }}>Hero</p>
                  <p className="text-xl font-bold font-display" style={{ color: 'var(--foreground)' }}>{name}</p>
                </div>
              </div>
              <div className="h-px w-full" style={{ background: 'var(--border)' }} />
              <div className="grid grid-cols-2 gap-3">
                {STATS_STEPS.map((stat) => (
                  <div key={stat} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ background: STAT_COLORS[stat] }} />
                    <span className="text-sm" style={{ color: 'var(--foreground-muted)' }}>
                      {STAT_LABELS[stat].name}
                    </span>
                    <span className="text-sm font-bold font-mono ml-auto" style={{ color: STAT_COLORS[stat] }}>
                      {stats[stat]}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={handleStart}
              className="btn-primary w-full py-4 text-lg"
              style={{ fontSize: '1.1rem' }}
            >
              Enter the Realm
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
