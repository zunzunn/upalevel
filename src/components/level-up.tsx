'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';

interface LevelUpProps {
  level: number;
  onClose: () => void;
}

export function LevelUp({ level, onClose }: LevelUpProps) {
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-[9999] flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        {/* Backdrop */}
        <motion.div
          className="absolute inset-0"
          style={{ background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        />

        {/* Content */}
        <motion.div
          className="relative flex flex-col items-center gap-6 p-12 text-center"
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.1 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Particle burst */}
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 rounded-full"
              style={{ background: i % 2 === 0 ? 'var(--accent)' : 'var(--accent-light)' }}
              initial={{
                x: 0,
                y: 0,
                opacity: 1,
                scale: 1,
              }}
              animate={{
                x: Math.cos((i / 12) * Math.PI * 2) * 120,
                y: Math.sin((i / 12) * Math.PI * 2) * 120,
                opacity: 0,
                scale: 0,
              }}
              transition={{ duration: 0.8, delay: 0.3 + i * 0.02 }}
            />
          ))}

          <Sparkles className="w-16 h-16" style={{ color: 'var(--accent-light)' }} strokeWidth={1.5} />
          <div>
            <p className="text-sm font-medium uppercase tracking-widest mb-2" style={{ color: 'var(--foreground-muted)' }}>
              Level Up
            </p>
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 15, delay: 0.4 }}
            >
              <span
                className="text-8xl font-bold font-display"
                style={{ color: 'var(--accent)', textShadow: '0 0 40px var(--xp-glow)' }}
              >
                {level}
              </span>
            </motion.div>
          </div>
          <p className="text-lg font-medium" style={{ color: 'var(--foreground)' }}>
            You have grown stronger.
          </p>
          <button onClick={onClose} className="btn-primary mt-2">
            Continue
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
