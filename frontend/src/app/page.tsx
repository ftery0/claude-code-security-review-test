"use client";

import { useEffect, useState } from "react";
import { getPosts } from "@/lib/api";
import { Post } from "@/types";

export default function HomePage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getPosts().then((data) => {
      setPosts(Array.isArray(data) ? data : []);
      setLoading(false);
    });
  }, []);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const data = await getPosts(search);
    setPosts(Array.isArray(data) ? data : []);
    setLoading(false);
  };

  return (
    <div>
      <h1 style={{ marginBottom: 20 }}>Latest Posts</h1>

      <form onSubmit={handleSearch} style={{ display: "flex", gap: 8, marginBottom: 28 }}>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search posts..."
          style={{ flex: 1, padding: "8px 12px", border: "1px solid #ddd", borderRadius: 4 }}
        />
        <button
          type="submit"
          style={{
            padding: "8px 18px",
            background: "#0070f3",
            color: "#fff",
            border: "none",
            borderRadius: 4,
            cursor: "pointer",
          }}
        >
          Search
        </button>
      </form>

      {loading && <p style={{ color: "#888" }}>Loading...</p>}

      {posts.map((post) => (
        <article
          key={post.id}
          style={{
            border: "1px solid #eee",
            borderRadius: 6,
            padding: "18px 20px",
            marginBottom: 16,
          }}
        >
          <h2 style={{ margin: "0 0 6px", fontSize: 18 }}>
            <a href={`/posts/${post.id}`} style={{ color: "#0070f3", textDecoration: "none" }}>
              {post.title}
            </a>
          </h2>
          <p style={{ margin: "0 0 10px", fontSize: 12, color: "#888" }}>
            by {(post as any).author ?? "unknown"} · {post.created_at}
          </p>
          <div
            style={{ fontSize: 14, color: "#444", lineHeight: 1.6 }}
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </article>
      ))}

      {!loading && posts.length === 0 && (
        <p style={{ color: "#888" }}>No posts found.</p>
      )}
    </div>
  );
}
