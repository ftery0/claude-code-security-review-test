"use client";

import { useState } from "react";
import { login } from "@/lib/api";
import { AuthResponse } from "@/types";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [debugInfo, setDebugInfo] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setDebugInfo(null);

    const data: AuthResponse = await login(username, password);

    if (data.error) {
      setError(data.error);
      if (data.debug) setDebugInfo(data.debug);
      return;
    }

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    const params = new URLSearchParams(window.location.search);
    const returnUrl = params.get("returnUrl") || "/";
    window.location.href = returnUrl;
  };

  return (
    <div style={{ maxWidth: 360 }}>
      <h1 style={{ marginBottom: 20 }}>Sign In</h1>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ padding: "9px 12px", border: "1px solid #ddd", borderRadius: 4 }}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ padding: "9px 12px", border: "1px solid #ddd", borderRadius: 4 }}
        />
        <button
          type="submit"
          style={{
            padding: "10px",
            background: "#0070f3",
            color: "#fff",
            border: "none",
            borderRadius: 4,
            cursor: "pointer",
            fontWeight: 600,
          }}
        >
          Sign In
        </button>
      </form>

      {error && (
        <div style={{ marginTop: 16 }}>
          <p style={{ color: "#dc2626", margin: 0 }}>{error}</p>
          {debugInfo && (
            <pre
              style={{
                background: "#fef2f2",
                border: "1px solid #fca5a5",
                borderRadius: 4,
                padding: 10,
                fontSize: 12,
                marginTop: 8,
                overflowX: "auto",
              }}
            >
              {JSON.stringify(debugInfo, null, 2)}
            </pre>
          )}
        </div>
      )}

      <p style={{ marginTop: 16, fontSize: 14 }}>
        Don&apos;t have an account? <a href="/register">Register</a>
      </p>
    </div>
  );
}
