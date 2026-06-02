'use client';

import { useState, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Send, Mic, MicOff } from 'lucide-react';
import { MAX_MESSAGE_LENGTH } from '@/lib/utils/constants';

interface ChatInputProps {
  onSend: (text: string) => void;
  disabled: boolean;
}

export function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [text, setText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const recognitionRef = useRef<any>(null);

  const handleSubmit = useCallback(() => {
    const trimmed = text.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setText('');
    if (inputRef.current) {
      inputRef.current.style.height = 'auto';
    }
  }, [text, disabled, onSend]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
    if (inputRef.current) {
      inputRef.current.style.height = 'auto';
      inputRef.current.style.height = Math.min(inputRef.current.scrollHeight, 120) + 'px';
    }
  };

  const toggleVoiceInput = useCallback(() => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.lang = 'es-ES';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setText((prev) => prev + transcript);
    };

    recognition.onend = () => setIsListening(false);
    recognition.onerror = () => setIsListening(false);

    recognitionRef.current = recognition;
    recognition.start();
    setIsListening(true);
  }, [isListening]);

  const charsLeft = MAX_MESSAGE_LENGTH - text.length;

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="border-t border-white/10 bg-black/40 backdrop-blur-xl px-3 py-3 sm:px-4"
    >
      <div className="flex items-end gap-2 max-w-4xl mx-auto">
        <button
          onClick={toggleVoiceInput}
          className={`flex-shrink-0 p-2.5 rounded-xl transition-all duration-300 ${
            isListening
              ? 'bg-[#ff6b8a] text-white shadow-lg shadow-[#ff6b8a]/40'
              : 'bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-white/10'
          }`}
          title={isListening ? 'Detener grabación' : 'Entrada de voz'}
        >
          {isListening ? <MicOff size={18} /> : <Mic size={18} />}
        </button>

        <div className="flex-1 relative">
          <textarea
            ref={inputRef}
            value={text}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
            placeholder="Escribe un mensaje..."
            maxLength={MAX_MESSAGE_LENGTH}
            rows={1}
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-white placeholder-white/30 text-sm resize-none outline-none focus:border-[#00f0ff]/50 focus:ring-1 focus:ring-[#00f0ff]/30 transition-all pr-12"
          />
          {text.length > MAX_MESSAGE_LENGTH * 0.8 && (
            <span className={`absolute right-3 bottom-2.5 text-xs ${
              charsLeft < 20 ? 'text-[#ff6b8a]' : 'text-white/30'
            }`}>
              {charsLeft}
            </span>
          )}
        </div>

        <button
          onClick={handleSubmit}
          disabled={!text.trim() || disabled}
          className="flex-shrink-0 p-2.5 rounded-xl bg-gradient-to-r from-[#00f0ff] to-[#ff6b8a] text-white disabled:opacity-30 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-[#00f0ff]/30 transition-all duration-300"
        >
          <Send size={18} />
        </button>
      </div>
    </motion.div>
  );
}
