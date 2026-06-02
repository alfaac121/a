export type Emotion = 'happy' | 'sad' | 'blush' | 'surprised' | 'thoughtful' | 'inLove' | 'neutral';

export type Personality = 'sweet' | 'shy' | 'outgoing' | 'gamer' | 'intellectual';

export type AffinityLevel = 'stranger' | 'friend' | 'close' | 'veryClose';

export type ThemeMode = 'cyberpunk' | 'pastel' | 'midnight' | 'sunset';

export interface Message {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: number;
  emotion?: Emotion;
}

export interface ChatState {
  messages: Message[];
  isTyping: boolean;
}

export interface AvatarState {
  currentEmotion: Emotion;
  isSpeaking: boolean;
  blinkEnabled: boolean;
  expressionIntensity: number;
}

export interface VoiceState {
  enabled: boolean;
  volume: number;
  rate: number;
  pitch: number;
}

export interface AffinityState {
  level: AffinityLevel;
  points: number;
  nextLevelAt: number;
}

export interface SettingsState {
  name: string;
  personality: Personality;
  theme: ThemeMode;
  voice: VoiceState;
  openAIKey: string;
  openAIModel: string;
}

export interface AppState {
  chat: ChatState;
  avatar: AvatarState;
  affinity: AffinityState;
  settings: SettingsState;
  isSettingsOpen: boolean;
}

export interface AIResponse {
  content: string;
  emotion: Emotion;
}
