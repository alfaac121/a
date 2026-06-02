'use client';

import { motion } from 'framer-motion';
import { useStore } from '@/lib/store/useStore';
import { AFFINITY_THRESHOLDS, AFFINITY_LABELS, THEME_COLORS } from '@/lib/utils/constants';
import { Heart } from 'lucide-react';

export function AffinityDisplay() {
  const { affinityLevel, affinityPoints, theme } = useStore();
  const color = THEME_COLORS[theme] ?? THEME_COLORS.cyberpunk;

  const nextLevel = affinityLevel === 'veryClose'
    ? AFFINITY_THRESHOLDS.veryClose
    : affinityLevel === 'close'
    ? AFFINITY_THRESHOLDS.veryClose
    : affinityLevel === 'friend'
    ? AFFINITY_THRESHOLDS.close
    : AFFINITY_THRESHOLDS.friend;

  const progress = Math.min((affinityPoints / nextLevel) * 100, 100);

  return (
    <div className="px-3 py-2">
      <div className="flex items-center gap-2 mb-1.5">
        <Heart size={14} className="text-[#ff6b8a]" fill="#ff6b8a" />
        <span className="text-xs text-white/60">{AFFINITY_LABELS[affinityLevel]}</span>
        <span className="text-xs text-white/30 ml-auto">{affinityPoints} pts</span>
      </div>
      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, ${color}, #ff6b8a)`,
          }}
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
