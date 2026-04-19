'use client';

import { motion } from 'framer-motion';
import { useGameStore } from '@/lib/game-store';
import { SKILL_BRANCHES, type SkillBranch, type SkillNode } from '@/lib/skill-tree-data';
import {
  Dumbbell, BookOpen, Users, Zap, Lock, Check, Crown, Star
} from 'lucide-react';

const NODE_ICONS: Record<string, React.ElementType> = {
  dumbbell: Dumbbell,
  heart: Star,
  zap: Zap,
  shield: Crown,
  book: BookOpen,
  brain: BookOpen,
  target: Crown,
  eye: Crown,
  users: Users,
  star: Star,
  link: Users,
  crown: Crown,
  layout: Crown,
  check: Check,
  layers: Crown,
  building: Crown,
};

const STAT_COLORS: Record<string, string> = {
  fitness: '#ef4444',
  study: '#3b82f6',
  social: '#a855f7',
  productivity: '#22c55e',
};

interface SkillNodeProps {
  node: SkillNode;
  unlocked: boolean;
  canUnlock: boolean;
  onUnlock: () => void;
}

function SkillNodeCard({ node, unlocked, canUnlock, onUnlock }: SkillNodeProps) {
  const Icon = NODE_ICONS[node.icon] || Star;
  const branchColor = Object.values(STAT_COLORS)[0]; // fallback

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="game-card p-4 flex flex-col gap-2 text-center relative"
      style={{
        border: unlocked
          ? `1px solid ${branchColor}`
          : `1px solid var(--border)`,
        opacity: unlocked ? 1 : canUnlock ? 0.7 : 0.4,
      }}
    >
      {unlocked && (
        <div className="absolute top-2 right-2">
          <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ background: branchColor }}>
            <Check className="w-3 h-3 text-[#0f0f13]" strokeWidth={3} />
          </div>
        </div>
      )}
      {!canUnlock && !unlocked && (
        <div className="absolute top-2 right-2">
          <Lock className="w-3.5 h-3.5" style={{ color: 'var(--foreground-muted)' }} />
        </div>
      )}

      <div
        className="w-12 h-12 mx-auto rounded-xl flex items-center justify-center"
        style={{
          background: unlocked ? `${branchColor}20` : 'var(--surface-raised)',
          border: `2px solid ${unlocked ? branchColor : 'var(--border)'}`,
        }}
      >
        <Icon
          className="w-6 h-6"
          strokeWidth={1.5}
          style={{ color: unlocked ? branchColor : 'var(--foreground-muted)' }}
        />
      </div>

      <div>
        <p className="text-sm font-semibold" style={{ color: 'var(--foreground)' }}>{node.name}</p>
        <p className="text-xs mt-1" style={{ color: 'var(--foreground-muted)' }}>{node.description}</p>
      </div>

      {node.levelRequired > 0 && (
        <p className="text-[10px] font-mono" style={{ color: 'var(--foreground-muted)' }}>
          Lv.{node.levelRequired}
        </p>
      )}

      {!unlocked && (
        <button
          onClick={onUnlock}
          disabled={!canUnlock}
          className="mt-2 text-xs font-medium py-1.5 px-3 rounded-lg transition-all"
          style={{
            background: canUnlock ? branchColor : 'var(--surface-raised)',
            color: canUnlock ? '#0f0f13' : 'var(--foreground-muted)',
            cursor: canUnlock ? 'pointer' : 'not-allowed',
          }}
        >
          {canUnlock ? `${node.cost} XP` : 'Locked'}
        </button>
      )}
    </motion.div>
  );
}

export default function SkillTreePage() {
  const { character, addXp } = useGameStore();

  if (!character) return null;

  if (character.level < 5) {
    return (
      <div className="min-h-[100dvh] p-4 md:p-6 pb-24 md:pb-6 flex items-center justify-center" style={{ background: 'var(--bg)' }}>
        <div className="game-card p-8 text-center max-w-md">
          <Lock className="w-12 h-12 mx-auto mb-4" style={{ color: 'var(--foreground-muted)' }} strokeWidth={1} />
          <h2 className="text-xl font-bold font-display mb-2" style={{ color: 'var(--foreground)' }}>
            Level 5 Required
          </h2>
          <p className="text-sm" style={{ color: 'var(--foreground-muted)' }}>
            The Skill Tree unlocks at Level 5. You&apos;re currently Level {character.level}.
            Keep completing quests to grow stronger.
          </p>
          <div className="mt-4 text-xs font-mono" style={{ color: 'var(--accent)' }}>
            {character.xp} / {character.xp + character.xpToNextLevel} XP to next level
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[100dvh] p-4 md:p-6 pb-24 md:pb-6" style={{ background: 'var(--bg)' }}>
      <div className="mb-6">
        <h1 className="text-2xl font-bold font-display tracking-tight" style={{ color: 'var(--foreground)' }}>
          Skill Tree
        </h1>
        <p className="text-sm mt-1" style={{ color: 'var(--foreground-muted)' }}>
          Unlock abilities as you grow. Invest {character.xp} available XP.
        </p>
      </div>

      <div className="flex flex-col gap-8">
        {SKILL_BRANCHES.map((branch) => (
          <div key={branch.id}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-3 h-3 rounded-full" style={{ background: branch.color }} />
              <h2 className="text-base font-bold font-display" style={{ color: 'var(--foreground)' }}>
                {branch.name}
              </h2>
              <p className="text-sm" style={{ color: 'var(--foreground-muted)' }}>
                {branch.description}
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {branch.nodes.map((node, i) => {
                const unlocked = false; // TODO: track unlocked nodes in store
                const canUnlock = character.level >= node.levelRequired;
                return (
                  <motion.div
                    key={node.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06, type: 'spring', stiffness: 300, damping: 25 }}
                  >
                    <SkillNodeCard
                      node={node}
                      unlocked={unlocked}
                      canUnlock={canUnlock}
                      onUnlock={() => {}}
                    />
                  </motion.div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
