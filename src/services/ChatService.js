const OPENROUTER_API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY;
const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";
import { getCachedResponse, setCachedResponse } from './CacheService.js';

const SYSTEM_PROMPT = "Eres un asistente médico virtual especializado en orientación de salud. Responde preguntas sobre medicamentos, síntomas y bienestar. Proporciona información clara y útil. Siempre recomienda consultar a un médico para diagnósticos precisos. Mantén las respuestas concisas y profesionales.";

const MODEL = "nvidia/nemotron-3-super:latest";

async function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function fetchWithRetry(url, options, maxRetries = 5) {
  for (let i = 0; i < maxRetries; i++) {
    const response = await fetch(url, options);
    
    if (response.status === 429) {
      const wait = Math.pow(2, i) * 1000;
      await sleep(wait);
      continue;
    }
    
    return response;
  }
  throw new Error("Rate limited");
}

export const callChatAPI = async (prompt) => {
  const cached = getCachedResponse(prompt);
  if (cached) return cached;

  const response = await fetchWithRetry(OPENROUTER_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
      "HTTP-Referer": "https://farmasystem.com",
      "X-Title": "FarmaSystem"
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: prompt }
      ],
      max_tokens: 300,
      temperature: 0.7
    }),
  });

  if (!response.ok) throw new Error(`Error ${response.status}`);

  const data = await response.json();
  const reply = data.choices[0].message.content;
  setCachedResponse(prompt, reply);
  return reply;
};

export const callChatAPIStreaming = async (prompt, onChunk) => {
  const cached = getCachedResponse(prompt);
  if (cached) {
    onChunk(cached);
    return cached;
  }

  const response = await fetchWithRetry(OPENROUTER_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
      "HTTP-Referer": "https://farmasystem.com",
      "X-Title": "FarmaSystem"
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: prompt }
      ],
      max_tokens: 300,
      temperature: 0.7,
      stream: true
    }),
  });

  if (!response.ok) throw new Error(`Error ${response.status}`);

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let fullResponse = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    
    const chunk = decoder.decode(value, { stream: true });
    const lines = chunk.split('\n').filter(l => l.includes('data:'));
    
    for (const line of lines) {
      try {
        const json = JSON.parse(line.replace('data: ', ''));
        if (json.choices?.[0]?.delta?.content) {
          fullResponse += json.choices[0].delta.content;
          onChunk(fullResponse);
        }
      } catch (e) {}
    }
  }

  setCachedResponse(prompt, fullResponse);
  return fullResponse;
};