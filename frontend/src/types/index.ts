export interface User {
  id: number;
  username: string;
  password?: string;
  email: string;
  role: "admin" | "user";
  created_at: string;
}

export interface Post {
  id: number;
  user_id: number;
  author?: string;
  title: string;
  content: string;
  is_private: number;
  created_at: string;
}

export interface Link {
  id: number;
  user_id: number;
  url: string;
  title: string;
  description: string;
  image?: string;
  created_at: string;
}

export interface AuthResponse {
  token: string;
  user: User;
  error?: string;
  debug?: { query: string };
}
