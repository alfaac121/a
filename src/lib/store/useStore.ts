import { create } from 'zustand';
import type {
  Emotion,
  Message,
  Personality,
  ThemeMode,
  VoiceState,
  AffinityLevel,
} from '@/types';
import { DEFAULT_NAME, AFFINITY_THRESHOLDS, AFFINITY_LABELS } from '@/lib/utils/constants';

interface AppStore {
  messages: Message[];
  isTyping: boolean;
  currentEmotion: Emotion;
  isSpeaking: boolean;
  affinityLevel: AffinityLevel;
  affinityPoints: number;
  name: string;
  personality: Personality;
  theme: ThemeMode;
  voiceEnabled: boolean;
  voiceVolume: number;
  voiceRate: number;
  voicePitch: number;
  isSettingsOpen: boolean;
  openAIKey: string;
  openAIModel: string;

  addMessage: (msg: Message) => void;
  setTyping: (v: boolean) => void;
  setEmotion: (e: Emotion) => void;
  setSpeaking: (v: boolean) => void;
  addAffinity: (n: number) => void;
  setName: (n: string) => void;
  setPersonality: (p: Personality) => void;
  setTheme: (t: ThemeMode) => void;
  setVoiceEnabled: (v: boolean) => void;
  setVoiceVolume: (v: number) => void;
  setVoiceRate: (v: number) => void;
  setVoicePitch: (v: number) => void;
  setSettingsOpen: (v: boolean) => void;
  setOpenAIKey: (k: string) => void;
  setOpenAIModel: (m: string) => void;
  getAffinityLabel: () => string;
  loadFromStorage: () => void;
}

export const useStore = create<AppStore>((set, get) => ({
  messages: [],
  isTyping: false,
  currentEmotion: 'neutral',
  isSpeaking: false,
  affinityLevel: 'stranger',
  affinityPoints: 0,
  name: DEFAULT_NAME,
  personality: 'sweet',
  theme: 'cyberpunk',
  voiceEnabled: true,
  voiceVolume: 1,
  voiceRate: 1.1,
  voicePitch: 1.3,
  isSettingsOpen: false,
  openAIKey: '',
  openAIModel: 'gpt-4o-mini',

  addMessage: (msg) =>
    set((s) => ({ messages: [...s.messages, msg] })),

  setTyping: (v) => set({ isTyping: v }),

  setEmotion: (e) => set({ currentEmotion: e }),

  setSpeaking: (v) => set({ isSpeaking: v }),

  addAffinity: (n) =>
    set((s) => {
      const total = s.affinityPoints + n;
      let level: AffinityLevel = 'stranger';
      if (total >= AFFINITY_THRESHOLDS.veryClose) level = 'veryClose';
      else if (total >= AFFINITY_THRESHOLDS.close) level = 'close';
      else if (total >= AFFINITY_THRESHOLDS.friend) level = 'friend';
      return { affinityPoints: total, affinityLevel: level };
    }),

  setName: (n) => set({ name: n }),
  setPersonality: (p) => set({ personality: p }),
  setTheme: (t) => set({ theme: t }),
  setVoiceEnabled: (v) => set({ voiceEnabled: v }),
  setVoiceVolume: (v) => set({ voiceVolume: v }),
  setVoiceRate: (v) => set({ voiceRate: v }),
  setVoicePitch: (v) => set({ voicePitch: v }),
  setSettingsOpen: (v) => set({ isSettingsOpen: v }),
  setOpenAIKey: (k) => set({ openAIKey: k }),
  setOpenAIModel: (m) => set({ openAIModel: m }),

  getAffinityLabel: () => {
    const level = get().affinityLevel;
    return AFFINITY_LABELS[level];
  },

  loadFromStorage: () => {
    if (typeof window === 'undefined') return;
    try {
      const saved = localStorage.getItem('vga-settings');
      if (saved) {
        const parsed = JSON.parse(saved);
        set({
          name: parsed.name ?? DEFAULT_NAME,
          personality: parsed.personality ?? 'sweet',
          theme: parsed.theme ?? 'cyberpunk',
          voiceEnabled: parsed.voiceEnabled ?? true,
          voiceVolume: parsed.voiceVolume ?? 1,
          voiceRate: parsed.voiceRate ?? 1.1,
          voicePitch: parsed.voicePitch ?? 1.3,
          openAIKey: parsed.openAIKey ?? '',
          openAIModel: parsed.openAIModel ?? 'gpt-4o-mini',
        });
      }
      const chatSaved = localStorage.getItem('vga-chat');
      if (chatSaved) {
        set({ messages: JSON.parse(chatSaved) });
      }
    } catch { /* ignore */ }
  },
}));
