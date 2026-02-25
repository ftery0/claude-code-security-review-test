const API_BASE = "http://localhost:4000/api";

function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("token");
}

function authHeaders(): HeadersInit {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${getToken()}`,
  };
}

// Auth
export async function register(username: string, password: string, email: string) {
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password, email }),
  });
  return res.json();
}

export async function login(username: string, password: string) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  return res.json();
}

export async function getMe() {
  const res = await fetch(`${API_BASE}/auth/me`, { headers: authHeaders() });
  return res.json();
}

export async function getAllUsers() {
  const res = await fetch(`${API_BASE}/auth/users`);
  return res.json();
}

// Posts
export async function getPosts(search?: string) {
  const url = search ? `${API_BASE}/posts?search=${search}` : `${API_BASE}/posts`;
  const res = await fetch(url);
  return res.json();
}

export async function getMyPosts() {
  const res = await fetch(`${API_BASE}/posts/mine`, { headers: authHeaders() });
  return res.json();
}

export async function getPost(id: number) {
  const res = await fetch(`${API_BASE}/posts/${id}`, { headers: authHeaders() });
  return res.json();
}

export async function createPost(title: string, content: string, is_private: boolean) {
  const res = await fetch(`${API_BASE}/posts`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ title, content, is_private }),
  });
  return res.json();
}

export async function deletePost(id: number) {
  const res = await fetch(`${API_BASE}/posts/${id}`, {
    method: "DELETE",
    headers: authHeaders(),
  });
  return res.json();
}

// Links
export async function previewLink(url: string) {
  const res = await fetch(`${API_BASE}/links/preview`, {
    method: "POST",
    headers: authHeaders(),
    body: JSON.stringify({ url }),
  });
  return res.json();
}

export async function getLinks() {
  const res = await fetch(`${API_BASE}/links`, { headers: authHeaders() });
  return res.json();
}

// Files
export async function downloadFile(name: string) {
  const res = await fetch(`${API_BASE}/files/download?name=${name}`, {
    headers: { Authorization: `Bearer ${getToken()}` },
  });
  return res.blob();
}
