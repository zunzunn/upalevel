'use client';

import { motion } from 'framer-motion';
import { Sword, Book, Users, Zap } from 'lucide-react';

interface AvatarPickerProps {
  selected: number;
  onSelect: (id: number) => void;
  compact?: boolean;
}

// Pixel art avatars as inline SVGs
const AVATARS = [
  {
    id: 0,
    name: 'Warrior',
    desc: 'Strength and resilience',
    color: '#ef4444',
    bg: '#2d1515',
    icon: Sword,
  },
  {
    id: 1,
    name: 'Sage',
    desc: 'Wisdom and knowledge',
    color: '#3b82f6',
    bg: '#15202d',
    icon: Book,
  },
  {
    id: 2,
    name: 'Diplomat',
    desc: 'Charisma and connection',
    color: '#a855f7',
    bg: '#1d152d',
    icon: Users,
  },
  {
    id: 3,
    name: 'Architect',
    desc: 'Focus and execution',
    color: '#22c55e',
    bg: '#152d1d',
    icon: Zap,
  },
  {
    id: 4,
    name: 'Wanderer',
    desc: 'Balanced and adaptable',
    color: '#f59e0b',
    bg: '#2d2a15',
    icon: Sword,
  },
];

export function AvatarPicker({ selected, onSelect, compact }: AvatarPickerProps) {
  if (compact) {
    const avatar = AVATARS[selected];
    const Icon = avatar.icon;
    return (
      <div
        className="w-16 h-16 rounded-xl flex items-center justify-center"
        style={{ background: avatar.bg, border: `2px solid ${avatar.color}` }}
      >
        <Icon className="w-8 h-8" style={{ color: avatar.color }} strokeWidth={2} />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-5 gap-3 w-full">
      {AVATARS.map((avatar, i) => {
        const Icon = avatar.icon;
        const isSelected = selected === avatar.id;
        return (
          <motion.div
            key={avatar.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, type: 'spring', stiffness: 300, damping: 20 }}
            className="relative group cursor-pointer"
            onClick={() => onSelect(avatar.id)}
          >
            <motion.div
              className="w-full aspect-square rounded-2xl flex items-center justify-center"
              style={{
                background: avatar.bg,
                border: `2px solid ${isSelected ? avatar.color : 'var(--border)'}`,
                boxShadow: isSelected ? `0 0 20px ${avatar.color}40` : 'none',
              }}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            >
              <Icon
                className="w-8 h-8 md:w-10 md:h-10"
                style={{ color: isSelected ? avatar.color : 'var(--foreground-muted)' }}
                strokeWidth={isSelected ? 2.5 : 2}
              />
            </motion.div>
            {/* Selection ring */}
            {isSelected && (
              <motion.div
                className="absolute inset-0 rounded-2xl"
                style={{ border: `2px solid ${avatar.color}` }}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              />
            )}
            {/* Hover label */}
            <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              <p className="text-xs font-semibold px-2 py-1 rounded-lg" style={{ background: 'var(--surface-raised)', color: 'var(--foreground)' }}>
                {avatar.name}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
