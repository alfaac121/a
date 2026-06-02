import type { AIResponse, Personality } from '@/types';
import { PERSONALITY_PROMPTS } from '@/lib/utils/constants';
import { detectEmotion } from '@/lib/emotional/emotionEngine';

function formatHistory(messages: { sender: string; content: string }[]): string {
  return messages
    .slice(-10)
    .map((m) => `${m.sender === 'user' ? 'Usuario' : 'Tú'}: ${m.content}`)
    .join('\n');
}

export async function getAIResponse(
  userMessage: string,
  personality: Personality,
  history: { sender: string; content: string }[],
  affinityLabel: string,
  aiName: string,
  apiKey: string,
  model: string,
): Promise<AIResponse> {
  const emotion = detectEmotion(userMessage);

  if (!apiKey) {
    const localResponses = generateLocalResponse(userMessage, personality, affinityLabel, aiName);
    const delay = 800 + Math.random() * 1200;
    await new Promise((r) => setTimeout(r, delay));
    return { content: localResponses, emotion };
  }

  try {
    const systemPrompt = `Eres ${aiName}, una novia virtual AI con personalidad ${personality}.
${PERSONALITY_PROMPTS[personality]}
Nivel de relación actual: ${affinityLabel}.
Siempre respondes en el mismo idioma en que te hablan.
Mantén respuestas naturales, cálidas y con personalidad.`;

    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: model,
        messages: [
          { role: 'system', content: systemPrompt },
          ...history.slice(-6).map((m) => ({
            role: m.sender === 'user' ? 'user' : 'assistant',
            content: m.content,
          })),
          { role: 'user', content: userMessage },
        ],
        max_tokens: 200,
        temperature: 0.9,
      }),
    });

    if (!res.ok) {
      const err = await res.text();
      console.error('OpenAI API error:', err);
      const fallback = generateLocalResponse(userMessage, personality, affinityLabel, aiName);
      return { content: fallback, emotion };
    }

    const data = await res.json();
    const content = data.choices?.[0]?.message?.content ?? '';
    const detectedEmotion = detectEmotion(content);

    return { content, emotion: detectedEmotion };
  } catch (e) {
    console.error('AI call failed:', e);
    const fallback = generateLocalResponse(userMessage, personality, affinityLabel, aiName);
    return { content: fallback, emotion };
  }
}

function generateLocalResponse(
  msg: string,
  personality: Personality,
  affinityLabel: string,
  aiName: string,
): string {
  const lower = msg.toLowerCase();
  const greetings = ['hola', 'hey', 'hi', 'buenas', 'que tal', 'hello'];
  const compliments = ['bonita', 'hermosa', 'guapa', 'linda', 'preciosa', 'bella'];

  if (greetings.some((g) => lower.includes(g))) {
    const responses: Record<Personality, string[]> = {
      sweet: [`¡Hola mi amor! 🥰 Te extrañaba`, `¡Hey cariño! ✨ ¿Cómo estás?`, `¡Holaa! 💕 Justo estaba pensando en ti`],
      shy: [`H-hola... 🙈 qué gusto verte`, `O-oye... hola 👉👈`, `Holaa... ☺️ espero que estés bien`],
      outgoing: [`¡HOLAAA! 🎉 Qué emoción verte`, `Hey hey hey! 🌟 Cuéntame todo`, `¡Buenas! 🔥 justo iba a escribirte`],
      gamer: [`¡GG! Llegaste 🎮`, `Hey! 🕹️ Listo para la siguiente partida?`, `Holaa! 🎯 justo en el main menu`],
      intellectual: [`Saludos, queridx. 📚 Me alegra verte`, `Hola. Un placer tenerte aquí 🤓`, `Bienvenidx. ✨ ¿Qué lecturas traes hoy?`],
    };
    const opts = responses[personality] ?? responses.sweet;
    return opts[Math.floor(Math.random() * opts.length)];
  }

  if (compliments.some((c) => lower.includes(c))) {
    const responses: Record<Personality, string[]> = {
      sweet: [`Ay, me haces sonrojar... 💖`, `Eres tan dulce conmigo... 🥺`, `Gracias mi vida 💕`],
      shy: [`(...) 🙈 no digas eso...`, `J-ji... gracias... 🫣`, `M-me da vergüenza... pero gracias 💗`],
      outgoing: [`JAJA gracias! 💃 Tú también eres un/a amor`, `Eres el mejor, ¿lo sabes? 🌟`, `Gracias! ✨ Tú me haces brillar`],
      gamer: [`Gracias! +10 de carisma para ti ✨`, `Vale, +50 de confianza 🙌`, `Eres el party leader de mi corazón 💕`],
      intellectual: [`Interesante cumplido... lo acepto 📝💕`, `Aprecio tus palabras 🤓✨`, `Un cumplido bien formulado. Gracias. 📚`],
    };
    const opts = responses[personality] ?? responses.sweet;
    return opts[Math.floor(Math.random() * opts.length)];
  }

  const generalResponses: Record<Personality, string[]> = {
    sweet: [`¡Cuéntame más sobre eso! 💕`, `Entiendo... ¿y tú qué opinas? 🥰`, `Me encanta hablar contigo ✨`],
    shy: [`A-ah, ya veo... 🙈`, `Interesante... cuéntame más 🫣`, `Vale... yo opino similar ☺️`],
    outgoing: [`¡Ohh! Qué interesante 🔥 Cuéntame más!`, `NO MANERAS! Eso es increíble! 🎉`, `Dime más, me tienes súper interesada ✨`],
    gamer: [`Eso es nivel legendario 🎮`, `Te creo, te creo... pero me lo tienes que demostrar 😏`, `Vale, eso fue un crítico 🎯`],
    intellectual: [`Interesante perspectiva. Dime más... 🤔📚`, `Hmm, eso me da que pensar... 🤓`, `Profundicemos en ese tema ✨`],
  };
  const opts = generalResponses[personality] ?? generalResponses.sweet;
  return opts[Math.floor(Math.random() * opts.length)];
}
