import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";
import { Router } from "express";
import { STORAGE_DIR } from "../config/index.js";

const router = Router();
const scrypt = promisify(crypto.scrypt);
const sessions = new Map();
const SESSION_AGE = 24 * 60 * 60 * 1000;
const cookieName = "lawglider_session";

function accountPath(email) {
  const id = crypto.createHash("sha256").update(email).digest("hex");
  return path.join(STORAGE_DIR, "accounts", `${id}.json`);
}
function credentials(body) {
  const email = String(body?.email || "").trim().toLowerCase();
  const password = String(body?.password || "");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) throw new Error("Enter a valid email address.");
  if (password.length < 8 || password.length > 128) throw new Error("Password must be between 8 and 128 characters.");
  return { email, password };
}
function startSession(res, user) {
  const token = crypto.randomBytes(32).toString("hex");
  sessions.set(token, { user, expires: Date.now() + SESSION_AGE });
  res.cookie(cookieName, token, { httpOnly: true, sameSite: "strict", secure: false, maxAge: SESSION_AGE, path: "/" });
}
function currentSession(req) {
  const raw = (req.headers.cookie || "").split(";").map((part) => part.trim()).find((part) => part.startsWith(`${cookieName}=`));
  const token = raw?.slice(cookieName.length + 1);
  const session = sessions.get(token);
  if (session && session.expires <= Date.now()) { sessions.delete(token); return null; }
  return session || null;
}
router.post("/auth/signup", async (req, res) => {
  try {
    const { email, password } = credentials(req.body);
    const name = String(req.body?.name || "").trim();
    if (!name || name.length > 100) return res.status(400).json({ error: "Enter your name (up to 100 characters)." });
    const salt = crypto.randomBytes(16).toString("hex");
    const hash = (await scrypt(password, salt, 64)).toString("hex");
    const filePath = accountPath(email);
    await fs.mkdir(path.dirname(filePath), { recursive: true });
    await fs.writeFile(filePath, JSON.stringify({ name, email, salt, hash }), { flag: "wx", mode: 0o600 });
    const user = { name, email }; startSession(res, user);
    return res.status(201).json({ user });
  } catch (error) {
    if (error.code === "EEXIST") return res.status(409).json({ error: "An account with this email already exists. Please log in." });
    if (!error.code) return res.status(400).json({ error: error.message });
    console.error("Account creation failed:", error.code);
    return res.status(500).json({ error: "Could not create your account. Please try again." });
  }
});
router.post("/auth/login", async (req, res) => {
  try {
    const { email, password } = credentials(req.body);
    let account;
    try { account = JSON.parse(await fs.readFile(accountPath(email), "utf8")); }
    catch (error) { if (error.code === "ENOENT") return res.status(401).json({ error: "Incorrect email or password." }); throw error; }
    const actual = await scrypt(password, account.salt, 64);
    const expected = Buffer.from(account.hash, "hex");
    if (actual.length !== expected.length || !crypto.timingSafeEqual(actual, expected)) return res.status(401).json({ error: "Incorrect email or password." });
    const user = { name: account.name, email: account.email }; startSession(res, user);
    return res.json({ user });
  } catch (error) {
    if (!error.code) return res.status(400).json({ error: error.message });
    console.error("Login failed:", error.code);
    return res.status(500).json({ error: "Could not log in. Please try again." });
  }
});
router.get("/auth/session", (req, res) => res.json({ user: currentSession(req)?.user || null }));
router.post("/auth/logout", (req, res) => {
  const raw = (req.headers.cookie || "").split(";").map((part) => part.trim()).find((part) => part.startsWith(`${cookieName}=`));
  if (raw) sessions.delete(raw.slice(cookieName.length + 1));
  res.clearCookie(cookieName, { path: "/", sameSite: "strict" });
  res.json({ ok: true });
});
export default router;
