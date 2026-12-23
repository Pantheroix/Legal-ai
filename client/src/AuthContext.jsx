import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);
const backend = import.meta.env.VITE_BACKEND_ORIGIN || "";

async function request(path, body) {
  const response = await fetch(`${backend}/api/auth/${path}`, {
    credentials: "include",
    ...(body ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) } : {}),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "Could not connect to your account.");
  return data;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sessionError, setSessionError] = useState("");
  useEffect(() => {
    request("session").then((data) => setUser(data.user)).catch(() => setSessionError("Could not connect to the server. Make sure it is running, then refresh this page.")).finally(() => setLoading(false));
  }, []);
  async function authenticate(mode, details) {
    const data = await request(mode, details);
    localStorage.removeItem("legal-ai-document");
    setUser(data.user);
  }
  async function logout() {
    await request("logout", {});
    localStorage.removeItem("legal-ai-document");
    setUser(null);
  }
  return <AuthContext.Provider value={{ user, loading, sessionError, authenticate, logout }}>{children}</AuthContext.Provider>;
}
export function useAuth() { return useContext(AuthContext); }
