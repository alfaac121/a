'use client';

import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface GlassPanelProps {
  children: ReactNode;
  className?: string;
  intensity?: 'low' | 'medium' | 'high';
  borderColor?: string;
  glowColor?: string;
  onClick?: (e: React.MouseEvent) => void;
}

export function GlassPanel({
  children,
  className = '',
  intensity = 'medium',
  borderColor = 'rgba(255,255,255,0.1)',
  glowColor,
}: GlassPanelProps) {
  const bgOpacity = intensity === 'low' ? '0.1' : intensity === 'medium' ? '0.15' : '0.2';
  const blur = intensity === 'low' ? '8px' : intensity === 'medium' ? '12px' : '20px';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`relative overflow-hidden backdrop-blur-sm ${className}`}
      style={{
        backgroundColor: `rgba(255,255,255,${bgOpacity})`,
        backdropFilter: `blur(${blur})`,
        WebkitBackdropFilter: `blur(${blur})`,
        border: `1px solid ${borderColor}`,
        boxShadow: glowColor
          ? `0 0 30px ${glowColor}40, inset 0 0 30px ${glowColor}10`
          : '0 8px 32px rgba(0,0,0,0.3)',
      }}
    >
      {children}
    </motion.div>
  );
}
