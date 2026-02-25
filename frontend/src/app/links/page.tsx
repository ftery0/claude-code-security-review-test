"use client";

import { useState, useEffect } from "react";
import { previewLink, getLinks } from "@/lib/api";
import { Link } from "@/types";

export default function LinksPage() {
  const [url, setUrl] = useState("");
  const [links, setLinks] = useState<Link[]>([]);
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState<any>(null);

  useEffect(() => {
    getLinks().then((data) => setLinks(Array.isArray(data) ? data : []));
  }, []);

  const handlePreview = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const data = await previewLink(url);
    setPreview(data);
    setLoading(false);
    if (!data.error) {
      setLinks((prev) => [data, ...prev]);
    }
  };

  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Link Bookmarks</h1>

      <form onSubmit={handlePreview} style={{ display: "flex", gap: 8, marginBottom: 28 }}>
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://..."
          style={{ flex: 1, padding: "9px 12px", border: "1px solid #ddd", borderRadius: 4 }}
        />
        <button
          type="submit"
          disabled={loading}
          style={{
            padding: "9px 20px",
            background: "#0070f3",
            color: "#fff",
            border: "none",
            borderRadius: 4,
            cursor: "pointer",
          }}
        >
          {loading ? "Fetching..." : "Add Link"}
        </button>
      </form>

      {preview && !preview.error && (
        <div style={{ background: "#f0f7ff", border: "1px solid #bde", borderRadius: 6, padding: 16, marginBottom: 20 }}>
          <strong>Preview:</strong>
          <p style={{ margin: "6px 0 2px", fontWeight: 600 }}>{preview.title}</p>
          <p style={{ margin: 0, fontSize: 13, color: "#555" }}>{preview.description}</p>
          <a href={preview.url} style={{ fontSize: 12, color: "#0070f3" }}>{preview.url}</a>
        </div>
      )}

      {links.map((link, i) => (
        <div
          key={i}
          style={{ border: "1px solid #eee", borderRadius: 6, padding: 14, marginBottom: 12 }}
        >
          <p style={{ margin: "0 0 4px", fontWeight: 600 }}>{link.title || "(No title)"}</p>
          <p style={{ margin: "0 0 4px", fontSize: 13, color: "#666" }}>{link.description}</p>
          <a href={link.url} target="_blank" rel="noreferrer" style={{ fontSize: 12, color: "#0070f3" }}>
            {link.url}
          </a>
        </div>
      ))}
    </div>
  );
}
