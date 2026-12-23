import { GEMINI_EMBED_MODEL, LEGAL_OUTPUT_SCHEMA, TOP_K } from "../config/index.js";
import { arrayOrEmpty, parseModelJson, shorten } from "../utils/text.js";
import { embedSingle } from "./embeddingService.js";
import { generateContent, streamContent } from "./geminiClient.js";

const focusQuery = "summarize legal document key legal points important clauses obligations rights risks legal procedure stages and next actions";

async function analysisInput(record) {
  const chunks = await retrieveRelevantChunks(record, focusQuery, TOP_K);
  const context = chunks.map((chunk) => `${chunk.id}\n${chunk.text}`).join("\n\n---\n\n");
  return { chunks, prompt: `Use only the provided chunk context from the uploaded legal PDF. Write in beginner-friendly plain English. Always include citations using provided chunk IDs.\n\nChunk context:\n${context}` };
}

const analysisConfig = {
  systemInstruction: "You explain legal documents in educational form, not as final legal advice.",
  responseMimeType: "application/json",
  responseJsonSchema: LEGAL_OUTPUT_SCHEMA,
};

export async function generateLegalAnalysis(record) {
  const { chunks, prompt } = await analysisInput(record);
  return normalizeAnalysis(parseModelJson(await generateContent(prompt, analysisConfig)), chunks);
}

export async function streamLegalAnalysis(record, onDelta) {
  const { chunks, prompt } = await analysisInput(record);
  return normalizeAnalysis(parseModelJson(await streamContent(prompt, analysisConfig, onDelta)), chunks);
}

export async function answerQuestionWithRag(record, question) {
  const chunks = await retrieveRelevantChunks(record, question, TOP_K);
  const context = chunks.map((chunk) => `${chunk.id}\n${chunk.text}`).join("\n\n---\n\n");
  const answer = await generateContent(`Question: ${question}\n\nContext chunks:\n${context}`, {
    systemInstruction: "Answer the question using only the supplied document context. Give a concise, direct answer in plain English, ideally 2?4 short sentences and no more than 100 words. For a summary question, describe only the main purpose and most important points. Include relevant chunk citations like [chunk-3]. Use plain text without Markdown or bullet lists. If the answer is not in the context, say so.",
  });
  return { answer, citations: chunks.map((chunk) => ({ chunk_id: chunk.id, quote: shorten(chunk.text, 280) })) };
}

async function retrieveRelevantChunks(record, query, limit) {
  if (record.embeddingModel !== GEMINI_EMBED_MODEL) {
    throw new Error("This document uses an older or different embedding model. Please upload the PDF again.");
  }
  const queryVector = await embedSingle(query);
  if (!record.chunks?.every((chunk) => Array.isArray(chunk.embedding) && chunk.embedding.length === queryVector.length)) {
    throw new Error("Document embeddings are incompatible. Please upload the PDF again.");
  }
  return record.chunks.map((chunk) => ({ ...chunk, score: cosineSimilarity(queryVector, chunk.embedding) }))
    .sort((a, b) => b.score - a.score).slice(0, limit);
}

function cosineSimilarity(a, b) {
  if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return 0;
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i += 1) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  if (normA === 0 || normB === 0) return 0;
  return dot / (Math.sqrt(normA) * Math.sqrt(normB));
}

function normalizeAnalysis(modelOutput, retrievedChunks) {
  const fallbackCitations = retrievedChunks.slice(0, 4).map((chunk) => ({
    chunk_id: chunk.id,
    quote: shorten(chunk.text, 260),
  }));

  return {
    simplified_summary:
      modelOutput?.simplified_summary ||
      "Summary could not be generated. Please retry with a clearer PDF.",
    key_legal_points: arrayOrEmpty(modelOutput?.key_legal_points),
    important_clauses: arrayOrEmpty(modelOutput?.important_clauses).map(
      (item) => ({
        title: String(item?.title || "Clause"),
        explanation: String(item?.explanation || ""),
        citation: String(item?.citation || ""),
      }),
    ),
    obligations_and_rights: {
      obligations: arrayOrEmpty(
        modelOutput?.obligations_and_rights?.obligations,
      ),
      rights: arrayOrEmpty(modelOutput?.obligations_and_rights?.rights),
    },
    possible_risks_or_warnings: arrayOrEmpty(
      modelOutput?.possible_risks_or_warnings,
    ),
    legal_procedure: {
      overview: String(modelOutput?.legal_procedure?.overview || ""),
      stages: arrayOrEmpty(modelOutput?.legal_procedure?.stages),
    },
    next_actions: arrayOrEmpty(modelOutput?.next_actions),
    citations:
      arrayOrEmpty(modelOutput?.citations).length > 0
        ? arrayOrEmpty(modelOutput?.citations).map((citation) => ({
            chunk_id: String(citation?.chunk_id || ""),
            quote: String(citation?.quote || ""),
          }))
        : fallbackCitations,
  };
}
