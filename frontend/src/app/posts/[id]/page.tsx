"use client";

import { useEffect, useState } from "react";
import { getPost, deletePost } from "@/lib/api";
import { Post } from "@/types";

export default function PostPage({ params }: { params: { id: string } }) {
  const [post, setPost] = useState<Post | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getPost(Number(params.id)).then((data) => {
      if (data.error) setError(data.error);
      else setPost(data);
    });
  }, [params.id]);

  const handleDelete = async () => {
    if (!confirm("Delete this post?")) return;
    await deletePost(Number(params.id));
    window.location.href = "/";
  };

  if (error) return <p style={{ color: "#dc2626" }}>{error}</p>;
  if (!post) return <p style={{ color: "#888" }}>Loading...</p>;

  return (
    <article>
      <h1 style={{ marginBottom: 6 }}>{post.title}</h1>
      <p style={{ color: "#888", fontSize: 13, marginBottom: 20 }}>
        {post.is_private ? "🔒 Private" : "🌐 Public"} · {post.created_at}
      </p>

      <div
        style={{
          lineHeight: 1.8,
          fontSize: 15,
          borderTop: "1px solid #eee",
          paddingTop: 16,
        }}
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      <div style={{ marginTop: 32, borderTop: "1px solid #eee", paddingTop: 16 }}>
        <button
          onClick={handleDelete}
          style={{
            padding: "8px 16px",
            background: "#dc2626",
            color: "#fff",
            border: "none",
            borderRadius: 4,
            cursor: "pointer",
          }}
        >
          Delete Post
        </button>
      </div>
    </article>
  );
}
