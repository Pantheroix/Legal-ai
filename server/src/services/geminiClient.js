import { GoogleGenAI } from "@google/genai";
import { GEMINI_API_KEY, GEMINI_MODEL } from "../config/index.js";

export function getGeminiClient() {
  if (!GEMINI_API_KEY || GEMINI_API_KEY.startsWith("your_")) {
    throw new Error("Set GEMINI_API_KEY in server/.env and restart the server.");
  }
  return new GoogleGenAI({ apiKey: GEMINI_API_KEY });
}

export async function generateContent(contents, config = {}) {
  const response = await getGeminiClient().models.generateContent({
    model: GEMINI_MODEL, contents, config: { temperature: 0.2, abortSignal: AbortSignal.timeout(120000), ...config },
  });
  if (!response.text) throw new Error("Gemini returned an empty response.");
  return response.text;
}

export async function streamContent(contents, config, onDelta) {
  const stream = await getGeminiClient().models.generateContentStream({
    model: GEMINI_MODEL, contents, config: { temperature: 0.2, abortSignal: AbortSignal.timeout(120000), ...config },
  });
  let text = "";
  for await (const response of stream) {
    if (response.text) { text += response.text; onDelta(response.text); }
  }
  if (!text) throw new Error("Gemini returned an empty response.");
  return text;
}
