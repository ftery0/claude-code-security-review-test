export interface User {
  id: number;
  username: string;
  password: string;
  email: string;
  role: "admin" | "user";
  created_at: string;
}

export interface Post {
  id: number;
  user_id: number;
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
  created_at: string;
}

export interface FileRecord {
  id: number;
  user_id: number;
  filename: string;
  original_name: string;
  created_at: string;
}

export interface JwtPayload {
  id: number;
  username: string;
  role: string;
}

declare global {
  namespace Express {
    interface Request {
      user?: JwtPayload;
    }
  }
}
