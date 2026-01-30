import { GoogleGenAI } from "@google/genai";

let _client: GoogleGenAI | null = null;

export function getGenAIClient(): GoogleGenAI {
  if (!_client) {
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY || import.meta.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('Gemini API key is not configured. Set VITE_GEMINI_API_KEY in .env.local.');
    }
    _client = new GoogleGenAI({ apiKey });
  }
  return _client;
}
