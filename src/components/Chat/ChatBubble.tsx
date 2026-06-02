'use client';

import { motion } from 'framer-motion';
import { EMOJI_MAP } from '@/lib/utils/constants';
import type { Emotion } from '@/types';

interface ChatBubbleProps {
  content: string;
  sender: 'user' | 'ai';
  emotion?: Emotion;
  timestamp: number;
}

export function ChatBubble({ content, sender, emotion }: ChatBubbleProps) {
  const isAI = sender === 'ai';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`flex ${isAI ? 'justify-start' : 'justify-end'} mb-3 px-2`}
    >
      <div
        className={`relative max-w-[85%] sm:max-w-[75%] px-4 py-2.5 rounded-2xl backdrop-blur-md ${
          isAI
            ? 'bg-white/10 border border-white/10 text-white rounded-tl-sm'
            : 'bg-gradient-to-br from-[#00f0ff]/30 to-[#ff6b8a]/20 border border-[#00f0ff]/30 text-white rounded-tr-sm'
        }`}
      >
        {isAI && emotion && emotion !== 'neutral' && (
          <span className="mr-1.5 text-lg">{EMOJI_MAP[emotion]}</span>
        )}
        <p className="text-sm sm:text-base leading-relaxed whitespace-pre-wrap break-words">
          {content}
        </p>
      </div>
    </motion.div>
  );
}
