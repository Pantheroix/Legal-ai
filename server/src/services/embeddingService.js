import { GEMINI_EMBED_MODEL } from "../config/index.js";
import { getGeminiClient } from "./geminiClient.js";

export async function embedTexts(texts, taskType = "RETRIEVAL_DOCUMENT", onProgress = () => {}) {
  if (!Array.isArray(texts) || texts.length === 0) return [];
  const vectors = [];
  for (let i = 0; i < texts.length; i += 20) {
    const batch = texts.slice(i, i + 20);
    onProgress(i, texts.length);
    const response = await getGeminiClient().models.embedContent({
      model: GEMINI_EMBED_MODEL, contents: batch, config: { taskType, abortSignal: AbortSignal.timeout(60000) },
    });
    const embeddings = response.embeddings?.map((item) => item.values);
    if (!embeddings || embeddings.length !== batch.length || embeddings.some((v) => !Array.isArray(v) || !v.length)) {
      throw new Error("Gemini embedding generation failed.");
    }
    vectors.push(...embeddings);
  }
  return vectors;
}

export async function embedSingle(text) {
  const [vector] = await embedTexts([text], "RETRIEVAL_QUERY");
  return vector;
}
