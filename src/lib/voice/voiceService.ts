let utterance: SpeechSynthesisUtterance | null = null;

export function speak(text: string, volume: number, rate: number, pitch: number): Promise<void> {
  return new Promise((resolve) => {
    if (!window.speechSynthesis) {
      resolve();
      return;
    }

    window.speechSynthesis.cancel();

    utterance = new SpeechSynthesisUtterance(text);
    utterance.volume = volume;
    utterance.rate = rate;
    utterance.pitch = pitch;
    utterance.lang = 'es-ES';

    const voices = window.speechSynthesis.getVoices();
    const spanishVoice = voices.find(
      (v) => v.lang.startsWith('es') && v.name.toLowerCase().includes('female'),
    ) || voices.find((v) => v.lang.startsWith('es'));
    const softVoice = voices.find(
      (v) => v.name.toLowerCase().includes('google') && v.lang.startsWith('en'),
    );
    utterance.voice = spanishVoice || softVoice || null;

    utterance.onend = () => resolve();
    utterance.onerror = () => resolve();

    window.speechSynthesis.speak(utterance);
  });
}

export function stopSpeaking(): void {
  if (window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

export function isSpeaking(): boolean {
  return window.speechSynthesis?.speaking ?? false;
}
