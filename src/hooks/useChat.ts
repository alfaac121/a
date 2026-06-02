'use client';

import { useCallback } from 'react';
import { useStore } from '@/lib/store/useStore';
import { getAIResponse } from '@/lib/ai/aiService';
import { detectEmotion } from '@/lib/emotional/emotionEngine';
import { calculateAffinity } from '@/lib/emotional/affinitySystem';
import type { Message } from '@/types';

export function useChat() {
  const {
    messages,
    isTyping,
    personality,
    name,
    affinityLevel,
    affinityPoints,
    openAIKey,
    openAIModel,
    addMessage,
    setTyping,
    setEmotion,
    addAffinity,
    getAffinityLabel,
  } = useStore();

  const sendMessage = useCallback(
    async (content: string) => {
      if (!content.trim() || isTyping) return;

      const userMsg: Message = {
        id: Date.now().toString(),
        content: content.trim(),
        sender: 'user',
        timestamp: Date.now(),
      };

      addMessage(userMsg);
      setTyping(true);

      const userEmotion = detectEmotion(content);
      if (userEmotion !== 'neutral') setEmotion(userEmotion);

      const history = messages.map((m) => ({
        sender: m.sender,
        content: m.content,
      }));

      const response = await getAIResponse(
        content,
        personality,
        history,
        getAffinityLabel(),
        name,
        openAIKey,
        openAIModel,
      );

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        content: response.content,
        sender: 'ai',
        timestamp: Date.now(),
        emotion: response.emotion,
      };

      setTyping(false);
      addMessage(aiMsg);
      setEmotion(response.emotion);

      const affinityGain = calculateAffinity(affinityPoints, content.length);
      addAffinity(affinityGain);

      return response.content;
    },
    [
      messages,
      isTyping,
      personality,
      name,
      affinityPoints,
      openAIKey,
      openAIModel,
      addMessage,
      setTyping,
      setEmotion,
      addAffinity,
      getAffinityLabel,
    ],
  );

  return { messages, isTyping, sendMessage };
}
