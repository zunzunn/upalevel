'use client';

import { motion } from 'framer-motion';
import type { Character } from '@/lib/game-types';

interface AvatarDisplayProps {
  character: Character;
  size?: 'sm' | 'md' | 'lg';
  showGlow?: boolean;
  onClick?: () => void;
}

export function getAvatarTier(level: number): 1 | 2 | 3 {
  if (level >= 20) return 3;
  if (level >= 10) return 2;
  return 1;
}

export function getAvatarConfig(level: number, avatarId: number) {
  const tier = getAvatarTier(level);
  const configs = [
    // Tier 1 (Lv 1-9) — Basic adventurer
    [
      { base: '#2d1515', accent: '#ef4444', label: 'Apprentice Warrior' },
      { base: '#15202d', accent: '#3b82f6', label: 'Apprentice Sage' },
      { base: '#1d152d', accent: '#a855f7', label: 'Apprentice Diplomat' },
      { base: '#152d1d', accent: '#22c55e', label: 'Apprentice Architect' },
      { base: '#2d2a15', accent: '#f59e0b', label: 'Apprentice Wanderer' },
    ],
    // Tier 2 (Lv 10-19) — Seasoned hero with armor
    [
      { base: '#3d1515', accent: '#ef4444', label: 'Veteran Warrior', glow: '#ef444440' },
      { base: '#152535', accent: '#3b82f6', label: 'Veteran Sage', glow: '#3b82f640' },
      { base: '#251535', accent: '#a855f7', label: 'Veteran Diplomat', glow: '#a855f640' },
      { base: '#153525', accent: '#22c55e', label: 'Veteran Architect', glow: '#22c55e40' },
      { base: '#3d3520', accent: '#f59e0b', label: 'Veteran Wanderer', glow: '#f59e0b40' },
    ],
    // Tier 3 (Lv 20+) — Legendary champion with aura
    [
      { base: '#4d1010', accent: '#ef4444', label: 'Champion Warrior', glow: '#ef444460', aura: true },
      { base: '#102030', accent: '#3b82f6', label: 'Champion Sage', glow: '#3b82f660', aura: true },
      { base: '#351020', accent: '#a855f7', label: 'Champion Diplomat', glow: '#a855f660', aura: true },
      { base: '#102520', accent: '#22c55e', label: 'Champion Architect', glow: '#22c55e60', aura: true },
      { base: '#4d3510', accent: '#f59e0b', label: 'Champion Wanderer', glow: '#f59e0b60', aura: true },
    ],
  ];
  return configs[tier - 1][avatarId % 5];
}

// Pixel art avatar as SVG
export function PixelAvatar({ character, size = 'md', showGlow = false, onClick }: AvatarDisplayProps) {
  const config = getAvatarConfig(character.level, character.avatarId);
  const tier = getAvatarTier(character.level);

  const sizes = { sm: 40, md: 80, lg: 120 };
  const px = sizes[size];

  return (
    <motion.div
      className="relative cursor-pointer"
      onClick={onClick}
      animate={showGlow ? { scale: [1, 1.03, 1] } : {}}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
    >
      {config.glow && (
        <div
          className="absolute inset-0 rounded-2xl blur-xl"
          style={{
            background: config.glow,
          }}
        />
      )}
      {/* SVG pixel art avatar */}
      <svg
        width={px}
        height={px}
        viewBox="0 0 16 16"
        className="pixel-art rounded-2xl"
        style={{
          background: config.base,
          border: `2px solid ${config.accent}`,
          boxShadow: config.glow ? `0 0 20px ${config.glow}` : 'none',
        }}
      >
        {/* Tier 1: Simple pixel figure */}
        {/* Tier 2: Added helmet/armor */}
        {/* Tier 3: Full armor + aura glow pixels */}
        <rect x="6" y="2" width="4" height="3" fill={config.accent} opacity={0.9} />
        <rect x="5" y="5" width="6" height="4" fill={config.accent} opacity={tier >= 2 ? 0.8 : 0.5} />
        <rect x="4" y="6" width="8" height="3" fill={config.accent} opacity={0.3} />
        <rect x="5" y="9" width="2" height="4" fill={config.accent} opacity={0.6} />
        <rect x="9" y="9" width="2" height="4" fill={config.accent} opacity={0.6} />
        <rect x="6" y="6" width="4" height="2" fill={config.base} />
        <rect x="5" y="6" width="1" height="1" fill="white" opacity={0.9} />
        <rect x="10" y="6" width="1" height="1" fill="white" opacity={0.9} />
        <rect x="6" y="8" width="4" height="1" fill={config.base} />
        <rect x="4" y="13" width="3" height="2" fill={config.accent} opacity={0.5} />
        <rect x="9" y="13" width="3" height="2" fill={config.accent} opacity={0.5} />
        {tier >= 2 && (
          <>
            <rect x="4" y="4" width="8" height="1" fill={config.accent} opacity={0.3} />
            <rect x="5" y="9" width="6" height="1" fill={config.accent} opacity={0.4} />
          </>
        )}
        {tier >= 3 && config.aura && (
          <>
            {/* Aura particles */}
            <rect x="1" y="3" width="1" height="1" fill={config.accent} opacity={0.3} />
            <rect x="14" y="5" width="1" height="1" fill={config.accent} opacity={0.3} />
            <rect x="2" y="12" width="1" height="1" fill={config.accent} opacity={0.3} />
            <rect x="13" y="11" width="1" height="1" fill={config.accent} opacity={0.3} />
            <rect x="0" y="8" width="1" height="1" fill={config.accent} opacity={0.2} />
            <rect x="15" y="8" width="1" height="1" fill={config.accent} opacity={0.2} />
          </>
        )}
      </svg>
      {/* Level badge */}
      <div
        className="absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded-full text-[10px] font-mono font-bold"
        style={{
          background: config.accent,
          color: '#0f0f13',
        }}
      >
        {character.level}
      </div>
    </motion.div>
  );
}
