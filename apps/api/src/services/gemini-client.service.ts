import { GoogleGenAI } from '@google/genai';
import { env } from '../config.js';

type GeminiRequest = {
  model: string;
  contents: string;
  config: {
    responseMimeType: 'application/json';
    responseJsonSchema: object;
  };
};

type GeminiClientEntry = {
  client: GoogleGenAI;
  index: number;
};

const configuredKeys = Array.from(
  new Set(
    [
      ...(env.GEMINI_API_KEYS ?? '')
        .split(',')
        .map((value) => value.trim())
        .filter(Boolean),
      ...(env.GEMINI_API_KEY ? [env.GEMINI_API_KEY.trim()] : []),
    ].filter(Boolean),
  ),
);

const geminiClients: GeminiClientEntry[] = configuredKeys.map((apiKey, index) => ({
  client: new GoogleGenAI({ apiKey }),
  index,
}));

let nextClientIndex = 0;

export function hasGeminiClients() {
  return geminiClients.length > 0;
}

export function getGeminiClientCount() {
  return geminiClients.length;
}

export function executeGeminiRequest(request: GeminiRequest) {
  const entry = getNextGeminiClient();
  if (!entry) {
    return null;
  }

  return {
    clientIndex: entry.index,
    clientCount: geminiClients.length,
    request: entry.client.models.generateContent(request),
  };
}

function getNextGeminiClient() {
  if (geminiClients.length === 0) {
    return null;
  }

  const entry = geminiClients[nextClientIndex % geminiClients.length];
  nextClientIndex = (nextClientIndex + 1) % geminiClients.length;
  return entry;
}
