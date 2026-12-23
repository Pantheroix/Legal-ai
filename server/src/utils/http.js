import { TUNNEL_USER_AGENT } from "../config/index.js";

export async function fetchJson(url, options = {}) {
  const existingHeaders =
    options.headers instanceof Headers
      ? Object.fromEntries(options.headers.entries())
      : options.headers || {};

  const headers = {
    "Content-Type": "application/json", // ✅ always set
    "User-Agent": TUNNEL_USER_AGENT, // ✅ always set
    ...existingHeaders,
  };

  const response = await fetch(url, { ...options, headers });
  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    const errorText =
      payload?.error ||
      payload?.message ||
      `HTTP ${response.status} from ${url}`;
    throw new Error(errorText);
  }

  return payload;
}
