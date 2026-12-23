import { generateContent, streamContent } from "./geminiClient.js";

const CHAT_SYSTEM_PROMPT = "You are a legal assistant. Provide clear and practical legal guidance. Mention that users should consult a licensed lawyer for final legal advice.";

function normalizeMessages(history) {
  const messages = (Array.isArray(history) ? history : [])
    .filter((message) => ["user", "assistant"].includes(message?.role) && String(message.content || "").trim())
    .map((message) => ({ role: message.role === "assistant" ? "model" : "user", parts: [{ text: String(message.content).trim() }] }));
  if (!messages.some((message) => message.role === "user")) throw new Error("At least one user message is required.");
  return messages;
}

export async function generateChatReply(history) {
  return generateContent(normalizeMessages(history), { systemInstruction: CHAT_SYSTEM_PROMPT });
}

export async function streamChatReply(history, onDelta) {
  return streamContent(normalizeMessages(history), { systemInstruction: CHAT_SYSTEM_PROMPT }, onDelta);
}
