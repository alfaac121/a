'use client';

import { useStore } from '@/lib/store/useStore';
import { THEME_COLORS } from '@/lib/utils/constants';

export function NeonText({
  children,
  className = '',
  as: Tag = 'span',
  size = 'base',
}: {
  children: React.ReactNode;
  className?: string;
  as?: 'span' | 'h1' | 'h2' | 'h3' | 'p';
  size?: 'sm' | 'base' | 'lg' | 'xl' | '2xl';
}) {
  const theme = useStore((s) => s.theme);
  const color = THEME_COLORS[theme] ?? THEME_COLORS.cyberpunk;
  const sizes: Record<string, string> = {
    sm: 'text-sm',
    base: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl',
    '2xl': 'text-2xl',
  };

  return (
    <Tag
      className={`font-semibold ${sizes[size]} ${className}`}
      style={{
        color,
        textShadow: `0 0 7px ${color}, 0 0 10px ${color}, 0 0 21px ${color}`,
      }}
    >
      {children}
    </Tag>
  );
}
