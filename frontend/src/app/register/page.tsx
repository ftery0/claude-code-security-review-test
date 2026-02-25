"use client";

import { useState } from "react";
import { register } from "@/lib/api";

export default function RegisterPage() {
  const [form, setForm] = useState({ username: "", password: "", email: "" });
  const [result, setResult] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = await register(form.username, form.password, form.email);
    if (data.id) {
      setSuccess(true);
      setResult(`Account created! ID: ${data.id}`);
    } else {
      setSuccess(false);
      setResult(data.error ?? "Registration failed");
    }
  };

  return (
    <div style={{ maxWidth: 360 }}>
      <h1 style={{ marginBottom: 20 }}>Create Account</h1>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <input
          placeholder="Username"
          value={form.username}
          onChange={(e) => setForm({ ...form, username: e.target.value })}
          style={{ padding: "9px 12px", border: "1px solid #ddd", borderRadius: 4 }}
        />
        <input
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          style={{ padding: "9px 12px", border: "1px solid #ddd", borderRadius: 4 }}
        />
        <input
          type="email"
          placeholder="Email (optional)"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          style={{ padding: "9px 12px", border: "1px solid #ddd", borderRadius: 4 }}
        />
        <button
          type="submit"
          style={{
            padding: "10px",
            background: "#16a34a",
            color: "#fff",
            border: "none",
            borderRadius: 4,
            cursor: "pointer",
            fontWeight: 600,
          }}
        >
          Register
        </button>
      </form>

      {result && (
        <p style={{ marginTop: 14, color: success ? "#16a34a" : "#dc2626" }}>{result}</p>
      )}

      <p style={{ marginTop: 16, fontSize: 14 }}>
        Already have an account? <a href="/login">Sign in</a>
      </p>
    </div>
  );
}
