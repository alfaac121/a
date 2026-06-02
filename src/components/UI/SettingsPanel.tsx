'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/lib/store/useStore';
import { GlassPanel } from '@/components/UI/GlassPanel';
import { NeonText } from '@/components/UI/NeonText';
import { X, Volume2, Palette, User, Brain, Key, Settings } from 'lucide-react';
import type { Personality, ThemeMode } from '@/types';

const PERSONALITIES: { value: Personality; label: string; icon: string }[] = [
  { value: 'sweet', label: 'Dulce', icon: '🍬' },
  { value: 'shy', label: 'Tímida', icon: '💗' },
  { value: 'outgoing', label: 'Extrovertida', icon: '✨' },
  { value: 'gamer', label: 'Gamer', icon: '🎮' },
  { value: 'intellectual', label: 'Intelectual', icon: '📚' },
];

const THEMES: { value: ThemeMode; label: string; color: string }[] = [
  { value: 'cyberpunk', label: 'Cyberpunk', color: '#00f0ff' },
  { value: 'pastel', label: 'Pastel', color: '#ff9ecf' },
  { value: 'midnight', label: 'Medianoche', color: '#7c3aed' },
  { value: 'sunset', label: 'Atardecer', color: '#ff6b35' },
];

export function SettingsPanel() {
  const {
    isSettingsOpen,
    setSettingsOpen,
    name,
    setName,
    personality,
    setPersonality,
    theme,
    setTheme,
    voiceEnabled,
    setVoiceEnabled,
    voiceVolume,
    setVoiceVolume,
    voiceRate,
    setVoiceRate,
    voicePitch,
    setVoicePitch,
    openAIKey,
    setOpenAIKey,
    openAIModel,
    setOpenAIModel,
  } = useStore();

  const saveSettings = () => {
    try {
      localStorage.setItem('vga-settings', JSON.stringify({
        name, personality, theme, voiceEnabled,
        voiceVolume, voiceRate, voicePitch,
        openAIKey, openAIModel,
      }));
    } catch { /* ignore */ }
  };

  return (
    <AnimatePresence>
      {isSettingsOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          onClick={() => setSettingsOpen(false)}
        >
          <GlassPanel
            className="w-full max-w-md max-h-[85vh] overflow-y-auto rounded-2xl p-6"
            intensity="high"
            borderColor="rgba(255,255,255,0.15)"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Settings size={20} className="text-[#00f0ff]" />
                <NeonText size="xl">Configuración</NeonText>
              </div>
              <button
                onClick={() => setSettingsOpen(false)}
                className="p-1.5 rounded-lg hover:bg-white/10 text-white/60 hover:text-white transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-5">
              <div>
                <label className="flex items-center gap-2 text-sm text-white/70 mb-2">
                  <User size={14} /> Nombre
                </label>
                <input
                  value={name}
                  onChange={(e) => { setName(e.target.value); saveSettings(); }}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm outline-none focus:border-[#00f0ff]/50 focus:ring-1 focus:ring-[#00f0ff]/30 transition-all"
                  placeholder="Nombre de tu novia virtual"
                  maxLength={20}
                />
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm text-white/70 mb-2">
                  <Brain size={14} /> Personalidad
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {PERSONALITIES.map((p) => (
                    <button
                      key={p.value}
                      onClick={() => { setPersonality(p.value); saveSettings(); }}
                      className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm transition-all ${
                        personality === p.value
                          ? 'bg-[#00f0ff]/20 border border-[#00f0ff]/50 text-white'
                          : 'bg-white/5 border border-white/10 text-white/60 hover:bg-white/10'
                      }`}
                    >
                      <span>{p.icon}</span>
                      <span>{p.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm text-white/70 mb-2">
                  <Palette size={14} /> Tema visual
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {THEMES.map((t) => (
                    <button
                      key={t.value}
                      onClick={() => { setTheme(t.value); saveSettings(); }}
                      className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm transition-all ${
                        theme === t.value
                          ? 'border text-white'
                          : 'bg-white/5 border border-white/10 text-white/60 hover:bg-white/10'
                      }`}
                      style={{
                        borderColor: theme === t.value ? t.color : undefined,
                        backgroundColor: theme === t.value ? `${t.color}20` : undefined,
                      }}
                    >
                      <span
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: t.color }}
                      />
                      <span>{t.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm text-white/70 mb-3">
                  <Volume2 size={14} /> Voz
                </label>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-white/50">Activar voz</span>
                    <button
                      onClick={() => { setVoiceEnabled(!voiceEnabled); saveSettings(); }}
                      className={`relative w-10 h-5 rounded-full transition-colors ${
                        voiceEnabled ? 'bg-[#00f0ff]' : 'bg-white/20'
                      }`}
                    >
                      <motion.div
                        className="absolute top-0.5 w-4 h-4 bg-white rounded-full shadow"
                        animate={{ x: voiceEnabled ? 20 : 2 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      />
                    </button>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs text-white/50 mb-1">
                      <span>Volumen</span>
                      <span>{Math.round(voiceVolume * 100)}%</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.05"
                      value={voiceVolume}
                      onChange={(e) => { setVoiceVolume(parseFloat(e.target.value)); saveSettings(); }}
                      className="w-full accent-[#00f0ff]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs text-white/50 mb-1">
                      <span>Velocidad</span>
                      <span>{voiceRate.toFixed(1)}x</span>
                    </div>
                    <input
                      type="range"
                      min="0.5"
                      max="2"
                      step="0.1"
                      value={voiceRate}
                      onChange={(e) => { setVoiceRate(parseFloat(e.target.value)); saveSettings(); }}
                      className="w-full accent-[#00f0ff]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs text-white/50 mb-1">
                      <span>Tono</span>
                      <span>{voicePitch.toFixed(1)}</span>
                    </div>
                    <input
                      type="range"
                      min="0.5"
                      max="2"
                      step="0.1"
                      value={voicePitch}
                      onChange={(e) => { setVoicePitch(parseFloat(e.target.value)); saveSettings(); }}
                      className="w-full accent-[#00f0ff]"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="flex items-center gap-2 text-sm text-white/70 mb-2">
                  <Key size={14} /> OpenAI API (opcional)
                </label>
                <input
                  value={openAIKey}
                  onChange={(e) => { setOpenAIKey(e.target.value); saveSettings(); }}
                  type="password"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm outline-none focus:border-[#00f0ff]/50 focus:ring-1 focus:ring-[#00f0ff]/30 transition-all mb-2"
                  placeholder="sk-..."
                />
                <select
                  value={openAIModel}
                  onChange={(e) => { setOpenAIModel(e.target.value); saveSettings(); }}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white text-sm outline-none focus:border-[#00f0ff]/50 transition-all"
                >
                  <option value="gpt-4o-mini">GPT-4o Mini (rápido)</option>
                  <option value="gpt-4o">GPT-4o (potente)</option>
                  <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
                </select>
                <p className="text-[10px] text-white/30 mt-1">
                  Sin API key, responde con frases locales precargadas
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                saveSettings();
                setSettingsOpen(false);
              }}
              className="w-full mt-6 py-3 rounded-xl bg-gradient-to-r from-[#00f0ff] to-[#ff6b8a] text-white font-medium text-sm hover:shadow-lg hover:shadow-[#00f0ff]/20 transition-all"
            >
              Guardar configuración
            </button>
          </GlassPanel>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
