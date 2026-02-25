import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DevBlog",
  description: "Developer blog and link sharing platform",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body
        style={{
          fontFamily: "'Segoe UI', sans-serif",
          maxWidth: 860,
          margin: "0 auto",
          padding: "0 20px 40px",
          color: "#333",
        }}
      >
        <header
          style={{
            borderBottom: "2px solid #0070f3",
            padding: "14px 0",
            marginBottom: 28,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <a href="/" style={{ fontWeight: 700, fontSize: 20, color: "#0070f3", textDecoration: "none" }}>
            DevBlog
          </a>
          <nav style={{ display: "flex", gap: 20 }}>
            <a href="/posts/new" style={navLink}>New Post</a>
            <a href="/links" style={navLink}>Links</a>
            <a href="/admin" style={navLink}>Admin</a>
            <a href="/login" style={navLink}>Login</a>
          </nav>
        </header>
        {children}
      </body>
    </html>
  );
}

const navLink: React.CSSProperties = {
  color: "#555",
  textDecoration: "none",
  fontSize: 14,
};
