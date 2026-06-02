'use client';

import { useCallback, useRef } from 'react';
import { useStore } from '@/lib/store/useStore';
import { speak, stopSpeaking } from '@/lib/voice/voiceService';

export function useSpeechSynthesis() {
  const {
    voiceEnabled,
    voiceVolume,
    voiceRate,
    voicePitch,
    isSpeaking,
    setSpeaking,
  } = useStore();
  const currentTextRef = useRef('');

  const speakText = useCallback(
    async (text: string) => {
      if (!voiceEnabled) return;
      stopSpeaking();
      currentTextRef.current = text;
      setSpeaking(true);
      await speak(text, voiceVolume, voiceRate, voicePitch);
      setSpeaking(false);
    },
    [voiceEnabled, voiceVolume, voiceRate, voicePitch, setSpeaking],
  );

  const stop = useCallback(() => {
    stopSpeaking();
    setSpeaking(false);
  }, [setSpeaking]);

  return { speakText, stop, isSpeaking: isSpeaking };
}
