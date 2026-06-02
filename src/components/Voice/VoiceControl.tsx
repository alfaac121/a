'use client';

import { useStore } from '@/lib/store/useStore';
import { Volume2, VolumeX } from 'lucide-react';
import { motion } from 'framer-motion';

export function VoiceControl() {
  const { voiceEnabled, setVoiceEnabled } = useStore();

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => setVoiceEnabled(!voiceEnabled)}
      className={`relative p-2 rounded-xl transition-all ${
        voiceEnabled
          ? 'bg-white/10 border border-[#00f0ff]/30 text-[#00f0ff]'
          : 'bg-white/5 border border-white/10 text-white/40 hover:text-white/60'
      }`}
      title={voiceEnabled ? 'Desactivar voz' : 'Activar voz'}
    >
      {voiceEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
    </motion.button>
  );
}
