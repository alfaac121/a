import type { AffinityLevel } from '@/types';
import { AFFINITY_THRESHOLDS } from '@/lib/utils/constants';

export function calculateAffinity(currentPoints: number, messageLength: number): number {
  const base = Math.min(messageLength * 0.5, 5);
  const bonus = currentPoints < 50 ? 2 : currentPoints < 200 ? 1 : 0.5;
  return Math.round((base + bonus) * 10) / 10;
}

export function getAffinityLevel(points: number): AffinityLevel {
  if (points >= AFFINITY_THRESHOLDS.veryClose) return 'veryClose';
  if (points >= AFFINITY_THRESHOLDS.close) return 'close';
  if (points >= AFFINITY_THRESHOLDS.friend) return 'friend';
  return 'stranger';
}

export function getNextLevelPoints(points: number): number {
  const levels = [AFFINITY_THRESHOLDS.friend, AFFINITY_THRESHOLDS.close, AFFINITY_THRESHOLDS.veryClose];
  for (const lvl of levels) {
    if (points < lvl) return lvl;
  }
  return AFFINITY_THRESHOLDS.veryClose;
}
