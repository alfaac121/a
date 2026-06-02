'use client';

import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/lib/store/useStore';
import { useChat } from '@/hooks/useChat';
import { useSpeechSynthesis } from '@/hooks/useSpeechSynthesis';
import { ChatBubble } from './ChatBubble';
import { ChatInput } from './ChatInput';
import { TypingIndicator } from './TypingIndicator';
import { NeonText } from '@/components/UI/NeonText';

export function ChatInterface() {
  const { messages, isTyping, sendMessage } = useChat();
  const { speakText } = useSpeechSynthesis();
  const name = useStore((s) => s.name);
  const voiceEnabled = useStore((s) => s.voiceEnabled);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = async (text: string) => {
    const aiResponse = await sendMessage(text);
    if (aiResponse && voiceEnabled) {
      speakText(aiResponse);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex-shrink-0 px-4 py-3 border-b border-white/10">
        <NeonText size="lg">{name}</NeonText>
        <AnimatePresence>
          {isTyping && (
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-xs text-white/40"
            >
              escribiendo...
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      <div className="flex-1 overflow-y-auto py-4 space-y-1 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-white/30 text-sm gap-2 px-4">
            <p className="text-lg">💕</p>
            <p>Envía un mensaje para empezar a conversar</p>
          </div>
        )}
        {messages.map((msg) => (
          <ChatBubble
            key={msg.id}
            content={msg.content}
            sender={msg.sender}
            emotion={msg.emotion}
            timestamp={msg.timestamp}
          />
        ))}
        <AnimatePresence>
          {isTyping && <TypingIndicator />}
        </AnimatePresence>
        <div ref={messagesEndRef} />
      </div>

      <ChatInput onSend={handleSend} disabled={isTyping} />
    </div>
  );
}
