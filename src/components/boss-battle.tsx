'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Skull, Swords, Heart, Shield, Sparkles } from 'lucide-react';
import type { Boss } from '@/lib/boss-types';

interface BossBattleProps {
  boss: Boss;
  onDamage: (damage: number) => void;
  onClose: () => void;
}

const BOSS_ICONS = {
  beast: Skull,
  specter: Skull,
  golem: Shield,
  dragon: Swords,
};

const BOSS_COLORS = {
  beast: '#ef4444',
  specter: '#a855f7',
  golem: '#6b7280',
  dragon: '#f59e0b',
};

const TIER_NAMES = { 1: 'Common', 2: 'Elite', 3: 'Legendary' };

export function BossBattle({ boss, onDamage, onClose }: BossBattleProps) {
  const Icon = BOSS_ICONS[boss.appearance];
  const color = BOSS_COLORS[boss.appearance];
  const hpPct = (boss.currentHp / boss.maxHp) * 100;
  const [damageNumbers, setDamageNumbers] = useState<{ id: number; amount: number; x: number; y: number }[]>([]);

  function handleDealDamage(baseDamage: number) {
    const variance = Math.floor(baseDamage * 0.3 * (Math.random() - 0.5));
    const damage = baseDamage + variance;

    // Floating damage number
    const id = Date.now();
    const x = 100 + Math.random() * 200;
    const y = 200 + Math.random() * 100;
    setDamageNumbers((prev) => [...prev, { id, amount: damage, x, y }]);
    setTimeout(() => {
      setDamageNumbers((prev) => prev.filter((d) => d.id !== id));
    }, 1200);

    onDamage(damage);
  }

  // Auto-calculate damage from quests completed today
  const baseDamage = Math.floor(boss.maxHp / 10);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        style={{ background: 'rgba(0,0,0,0.88)', backdropFilter: 'blur(12px)' }}
        onClick={onClose}
      >
        <motion.div
          className="w-full max-w-lg relative"
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.85, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 250, damping: 25 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Boss Card */}
          <div
            className="game-card p-8 text-center"
            style={{ borderColor: `${color}40` }}
          >
            {/* Tier badge */}
            <div className="mb-4">
              <span
                className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full"
                style={{
                  background: `${color}20`,
                  color: color,
                  border: `1px solid ${color}40`,
                }}
              >
                {TIER_NAMES[boss.tier]} Boss
              </span>
            </div>

            {/* Boss Icon */}
            <motion.div
              className="w-32 h-32 mx-auto mb-6 rounded-3xl flex items-center justify-center relative"
              style={{
                background: `linear-gradient(135deg, ${color}15, ${color}05)`,
                border: `2px solid ${color}40`,
                boxShadow: `0 0 40px ${color}20`,
              }}
              animate={{
                scale: [1, 1.03, 1],
                boxShadow: [`0 0 30px ${color}15`, `0 0 60px ${color}30`, `0 0 30px ${color}15`],
              }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Icon className="w-16 h-16" style={{ color }} strokeWidth={1} />
              {/* Floating damage numbers */}
              {damageNumbers.map((dmg) => (
                <motion.div
                  key={dmg.id}
                  className="absolute text-2xl font-bold font-mono pointer-events-none"
                  style={{ color: '#22c55e', left: dmg.x, top: dmg.y }}
                  initial={{ opacity: 1, y: 0, scale: 1 }}
                  animate={{ opacity: 0, y: -60, scale: 1.3 }}
                  transition={{ duration: 1, ease: [0.34, 1.56, 0.64, 1] }}
                >
                  -{dmg.amount}
                </motion.div>
              ))}
            </motion.div>

            {/* Name + Title */}
            <h2 className="text-2xl font-bold font-display tracking-tight mb-1" style={{ color }}>
              {boss.name}
            </h2>
            <p className="text-sm italic mb-2" style={{ color: 'var(--foreground-muted)' }}>
              {boss.title}
            </p>
            <p className="text-sm mb-6" style={{ color: 'var(--foreground-muted)' }}>
              {boss.flavorText}
            </p>

            {/* HP Bar */}
            <div className="mb-2">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-bold" style={{ color }}>
                  HP
                </span>
                <span className="font-mono" style={{ color: 'var(--foreground-muted)' }}>
                  {boss.currentHp} / {boss.maxHp}
                </span>
              </div>
              <div className="w-full h-4 rounded-full overflow-hidden" style={{ background: 'var(--surface)' }}>
                <motion.div
                  className="h-full rounded-full"
                  style={{ background: color }}
                  animate={{ width: `${hpPct}%` }}
                  transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
                />
              </div>
            </div>

            {/* Damage info */}
            <div className="flex items-center justify-center gap-6 mb-6 text-xs" style={{ color: 'var(--foreground-muted)' }}>
              <div className="flex items-center gap-1.5">
                <Swords className="w-3.5 h-3.5" />
                <span>Quest = {baseDamage} dmg</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5" />
                <span>+{boss.xpReward} XP reward</span>
              </div>
            </div>

            {/* Action */}
            <div className="flex flex-col gap-3">
              <button
                onClick={() => handleDealDamage(baseDamage)}
                className="w-full py-4 rounded-2xl font-bold text-base transition-all duration-200 flex items-center justify-center gap-3"
                style={{
                  background: color,
                  color: '#0f0f13',
                }}
              >
                <Swords className="w-5 h-5" strokeWidth={2.5} />
                Strike ({baseDamage} dmg)
              </button>
              <button onClick={onClose} className="btn-ghost py-3">
                Close
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
