import { Router } from "express";
import { GEMINI_MODEL, GEMINI_EMBED_MODEL } from "../config/index.js";
const healthRouter = Router();
healthRouter.get("/health", (_req, res) => res.json({ ok: true, service: "legal-rag-server", provider: "gemini", chatModel: GEMINI_MODEL, embeddingModel: GEMINI_EMBED_MODEL }));
export default healthRouter;
