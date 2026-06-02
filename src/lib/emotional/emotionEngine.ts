import type { Emotion } from '@/types';

const POSITIVE_WORDS = [
  'feliz', 'alegre', 'contento', 'genial', 'maravilloso', 'excelente',
  'amor', 'encantador', 'precioso', 'hermoso', 'divertido', 'risa',
  'happy', 'love', 'great', 'wonderful', 'beautiful', 'amazing',
];

const SAD_WORDS = [
  'triste', 'llorar', 'deprimido', 'solo', 'soledad', 'melancolía',
  'sad', 'cry', 'depressed', 'lonely', 'heartbroken', 'miss',
];

const SURPRISED_WORDS = [
  'sorprendido', 'increíble', 'no puedo creer', 'shock', 'inesperado',
  'surprised', 'unbelievable', 'wow', 'no way', 'really?',
];

const THOUGHTFUL_WORDS = [
  'pienso', 'quizás', 'tal vez', 'reflexionar', 'filosofía', 'sentido',
  'think', 'maybe', 'perhaps', 'ponder', 'reflect', 'meaning',
];

const LOVE_WORDS = [
  'te quiero', 'te amo', 'enamorado', 'corazón', 'belleza', 'cariño',
  'love you', 'i love', 'romance', 'darling', 'sweetheart', 'babe',
];

function containsAny(text: string, words: string[]): boolean {
  const lower = text.toLowerCase();
  return words.some((w) => lower.includes(w));
}

export function detectEmotion(text: string): Emotion {
  if (containsAny(text, LOVE_WORDS)) return 'inLove';
  if (containsAny(text, SAD_WORDS)) return 'sad';
  if (containsAny(text, SURPRISED_WORDS)) return 'surprised';
  if (containsAny(text, THOUGHTFUL_WORDS)) return 'thoughtful';
  if (containsAny(text, POSITIVE_WORDS)) return 'happy';
  return 'neutral';
}
