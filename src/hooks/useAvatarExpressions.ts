'use client';

import { useEffect, useRef } from 'react';
import { useStore } from '@/lib/store/useStore';
import { BLINK_INTERVAL, BLINK_DURATION } from '@/lib/utils/constants';

export function useAvatarExpressions() {
  const { currentEmotion, isSpeaking, setEmotion } = useStore();
  const blinkRef = useRef<ReturnType<typeof setInterval>>(undefined);

  useEffect(() => {
    blinkRef.current = setInterval(() => {
      setEmotion('neutral');
    }, BLINK_INTERVAL);

    return () => {
      if (blinkRef.current) clearInterval(blinkRef.current);
    };
  }, [setEmotion]);

  useEffect(() => {
    if (isSpeaking) {
      if (blinkRef.current) clearInterval(blinkRef.current);
    } else {
      blinkRef.current = setInterval(() => {
        setEmotion('neutral');
      }, BLINK_INTERVAL);
    }
  }, [isSpeaking, setEmotion]);

  return {
    emotion: currentEmotion,
    isSpeaking,
    blinkDuration: BLINK_DURATION,
  };
}
