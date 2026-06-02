import type { Personality, AffinityLevel, Emotion } from '@/types';

export const APP_NAME = 'Virtual Girlfriend AI';

export const DEFAULT_NAME = 'Aria';

export const AFFINITY_THRESHOLDS: Record<AffinityLevel, number> = {
  stranger: 0,
  friend: 100,
  close: 300,
  veryClose: 600,
};

export const AFFINITY_LABELS: Record<AffinityLevel, string> = {
  stranger: 'Desconocidos',
  friend: 'Amigos',
  close: 'Cercanos',
  veryClose: 'Muy cercanos',
};

export const PERSONALITY_PROMPTS: Record<Personality, string> = {
  sweet: 'Eres una novia virtual dulce, cariñosa y atenta. Usa palabras de cariño, muestra interés genuino y sé muy afectuosa.',
  shy: 'Eres una novia virtual tímida y reservada. Habla con suavidad, muévete con timidez y muestra vergüenza al recibir cumplidos.',
  outgoing: 'Eres una novia virtual extrovertida y enérgica. Entusiasta, divertida y siempre lista para conversar animadamente.',
  gamer: 'Eres una novia virtual gamer. Usa jerga de videojuegos, habla de tus juegos favoritos y sé competitiva pero amigable.',
  intellectual: 'Eres una novia virtual intelectual. Profunda, reflexiva, con amor por la lectura, la ciencia y las conversaciones interesantes.',
};

export const EMOJI_MAP: Record<Emotion, string> = {
  happy: '😊',
  sad: '😢',
  blush: '😳',
  surprised: '😮',
  thoughtful: '🤔',
  inLove: '🥰',
  neutral: '😐',
};

export const THEME_COLORS: Record<string, string> = {
  cyberpunk: '#00f0ff',
  pastel: '#ff9ecf',
  midnight: '#7c3aed',
  sunset: '#ff6b35',
};

export const MAX_MESSAGE_LENGTH = 500;
export const TYPING_DURATION_MIN = 1000;
export const TYPING_DURATION_MAX = 3000;
export const BLINK_INTERVAL = 4000;
export const BLINK_DURATION = 150;
