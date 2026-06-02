'use client';

import { Component, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { useStore } from '@/lib/store/useStore';
import { ChatInterface } from '@/components/Chat/ChatInterface';
import { VoiceControl } from '@/components/Voice/VoiceControl';
import { AffinityDisplay } from '@/components/Emotional/AffinityDisplay';
import { SettingsPanel } from '@/components/UI/SettingsPanel';
import { ParticleField } from '@/components/UI/ParticleField';
import { GlassPanel } from '@/components/UI/GlassPanel';
import { NeonText } from '@/components/UI/NeonText';
import { THEME_COLORS } from '@/lib/utils/constants';
import { Settings, Heart, Sparkles, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const VRMModel = dynamic(
  () => import('@/components/Avatar/VRMModel').then((m) => ({ default: m.VRMModel })),
  { ssr: false, loading: () => <AvatarFallback /> },
);

function AvatarFallback() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <Loader2 className="w-8 h-8 text-[#00f0ff] animate-spin" />
    </div>
  );
}

class ErrorBoundary extends Component<
  { children: React.ReactNode; fallback?: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; fallback?: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback || (
        <div className="w-full h-full flex items-center justify-center text-white/40 text-sm">
          Avatar no disponible
        </div>
      );
    }
    return this.props.children;
  }
}

export default function HomePage() {
  const [mounted, setMounted] = useState(false);
  const {
    name,
    theme,
    currentEmotion,
    isSpeaking,
    setSettingsOpen,
    loadFromStorage,
  } = useStore();

  useEffect(() => {
    setMounted(true);
    loadFromStorage();
  }, [loadFromStorage]);

  useEffect(() => {
    const save = () => {
      try {
        const s = useStore.getState();
        localStorage.setItem('vga-chat', JSON.stringify(s.messages.slice(-100)));
      } catch { /* ignore */ }
    };
    const interval = setInterval(save, 5000);
    return () => clearInterval(interval);
  }, []);

  const accentColor = THEME_COLORS[theme] ?? THEME_COLORS.cyberpunk;

  const emotionColors: Record<string, string> = {
    happy: '#fbbf24',
    sad: '#60a5fa',
    blush: '#ff6b8a',
    surprised: '#f59e0b',
    thoughtful: '#a78bfa',
    inLove: '#ff4080',
    neutral: accentColor,
  };

  if (!mounted) {
    return (
      <div className="h-dvh w-full bg-[#0a0a0f] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-[#00f0ff] animate-spin" />
      </div>
    );
  }

  return (
    <div
      className="h-dvh w-full flex flex-col overflow-hidden relative"
      style={{ backgroundColor: '#0a0a0f' }}
    >
      <ParticleField color={accentColor} />
      <SettingsPanel />

      <header className="relative z-10 flex items-center justify-between px-4 py-3 border-b border-white/10 bg-black/30 backdrop-blur-lg">
        <div className="flex items-center gap-3">
          <motion.div
            animate={{ scale: [1, 1.15, 1], rotate: [0, 5, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          >
            <Sparkles size={22} style={{ color: accentColor }} />
          </motion.div>
          <div>
            <NeonText size="lg" className="text-lg">{name}</NeonText>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{
                  backgroundColor: emotionColors[currentEmotion] ?? accentColor,
                  boxShadow: `0 0 6px ${emotionColors[currentEmotion] ?? accentColor}`,
                }}
              />
              <span className="text-[10px] text-white/40 uppercase tracking-wider">
                {isSpeaking ? 'Hablando...' : currentEmotion === 'neutral' ? 'Online' : currentEmotion}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <VoiceControl />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSettingsOpen(true)}
            className="p-2 rounded-xl bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-white/10 transition-all"
          >
            <Settings size={18} />
          </motion.button>
        </div>
      </header>

      <main className="flex-1 flex flex-col lg:flex-row relative z-10 overflow-hidden">
        <div className="relative w-full lg:w-[45%] h-[40vh] lg:h-full flex-shrink-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/30 pointer-events-none z-10" />
          <ErrorBoundary>
            <VRMModel />
          </ErrorBoundary>

          <div className="absolute bottom-0 left-0 right-0 z-20">
            <GlassPanel
              intensity="low"
              className="mx-3 mb-3 rounded-xl overflow-hidden"
              borderColor="rgba(255,255,255,0.05)"
            >
              <AffinityDisplay />
            </GlassPanel>
          </div>

          {currentEmotion !== 'neutral' && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="absolute top-3 right-3 z-20"
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1], rotate: [0, -5, 5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md"
                style={{
                  backgroundColor: `${emotionColors[currentEmotion]}30`,
                  border: `1px solid ${emotionColors[currentEmotion]}50`,
                }}
              >
                <Heart size={18} style={{ color: emotionColors[currentEmotion] }} fill={emotionColors[currentEmotion]} />
              </motion.div>
            </motion.div>
          )}
        </div>

        <div className="flex-1 flex flex-col lg:w-[55%] min-h-0 border-t lg:border-t-0 lg:border-l border-white/5">
          <GlassPanel
            intensity="low"
            className="flex-1 flex flex-col rounded-none border-0"
            borderColor="transparent"
          >
            <ChatInterface />
          </GlassPanel>
        </div>
      </main>
    </div>
  );
}
