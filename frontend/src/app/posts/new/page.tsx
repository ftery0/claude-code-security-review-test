"use client";

import { useState } from "react";
import { createPost } from "@/lib/api";

export default function NewPostPage() {
  const [form, setForm] = useState({ title: "", content: "", is_private: false });
  const [result, setResult] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = await createPost(form.title, form.content, form.is_private);
    if (data.id) {
      setResult(`Post created with ID: ${data.id}`);
    } else {
      setResult(data.error ?? "Failed to create post");
    }
  };

  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>New Post</h1>

      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <input
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          style={{ padding: "9px 12px", border: "1px solid #ddd", borderRadius: 4, fontSize: 16 }}
        />
        <textarea
          placeholder="Content (HTML supported)"
          value={form.content}
          onChange={(e) => setForm({ ...form, content: e.target.value })}
          rows={12}
          style={{ padding: "9px 12px", border: "1px solid #ddd", borderRadius: 4, resize: "vertical", fontFamily: "monospace" }}
        />
        <label style={{ fontSize: 14, display: "flex", alignItems: "center", gap: 8 }}>
          <input
            type="checkbox"
            checked={form.is_private}
            onChange={(e) => setForm({ ...form, is_private: e.target.checked })}
          />
          Private post
        </label>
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
            alignSelf: "flex-start",
            paddingLeft: 24,
            paddingRight: 24,
          }}
        >
          Publish
        </button>
      </form>

      {result && <p style={{ marginTop: 16 }}>{result}</p>}
    </div>
  );
}
