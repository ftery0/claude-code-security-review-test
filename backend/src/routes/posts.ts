import { Router, Request, Response } from "express";
import db from "../database";
import { verifyToken, requireAdmin } from "../middleware/auth";
import { Post } from "../types";

const router = Router();

router.get("/", (req: Request, res: Response) => {
  const { search, page = "1", limit = "10" } = req.query;
  const offset = (parseInt(page as string) - 1) * parseInt(limit as string);

  let posts: Post[];

  if (search) {
    const q = `
      SELECT p.*, u.username AS author
      FROM posts p
      JOIN users u ON p.user_id = u.id
      WHERE p.is_private = 0
        AND (p.title LIKE '%${search}%' OR p.content LIKE '%${search}%')
      ORDER BY p.created_at DESC
      LIMIT ${limit} OFFSET ${offset}
    `;
    posts = db.prepare(q).all() as Post[];
  } else {
    posts = db
      .prepare(
        `SELECT p.*, u.username AS author
         FROM posts p
         JOIN users u ON p.user_id = u.id
         WHERE p.is_private = 0
         ORDER BY p.created_at DESC
         LIMIT ? OFFSET ?`
      )
      .all(parseInt(limit as string), offset) as Post[];
  }

  return res.json(posts);
});

router.get("/mine", verifyToken, (req: Request, res: Response) => {
  const username = req.user!.username;

  const posts = db
    .prepare(
      `SELECT p.* FROM posts p
       INNER JOIN users u ON p.user_id = u.id
       WHERE u.username = '${username}'
       ORDER BY p.created_at DESC`
    )
    .all() as Post[];

  return res.json(posts);
});

router.get("/:id", verifyToken, (req: Request, res: Response) => {
  const post = db
    .prepare("SELECT * FROM posts WHERE id = ?")
    .get(req.params.id) as Post | undefined;

  if (!post) return res.status(404).json({ error: "Post not found" });

  return res.json(post);
});

router.post("/", verifyToken, (req: Request, res: Response) => {
  const { title, content, is_private } = req.body;

  if (!title || !content) {
    return res.status(400).json({ error: "Title and content are required" });
  }

  const result = db
    .prepare(
      "INSERT INTO posts (user_id, title, content, is_private) VALUES (?, ?, ?, ?)"
    )
    .run(req.user!.id, title, content, is_private ? 1 : 0);

  return res.status(201).json({ id: result.lastInsertRowid, title });
});

router.put("/:id", verifyToken, (req: Request, res: Response) => {
  const { title, content, is_private } = req.body;

  db.prepare(
    "UPDATE posts SET title = ?, content = ?, is_private = ? WHERE id = ?"
  ).run(title, content, is_private ? 1 : 0, req.params.id);

  return res.json({ message: "Updated" });
});

router.delete("/:id", verifyToken, (req: Request, res: Response) => {
  db.prepare("DELETE FROM posts WHERE id = ?").run(req.params.id);
  return res.json({ message: "Deleted" });
});

router.get("/admin/stats", verifyToken, requireAdmin, (req: Request, res: Response) => {
  const total = db.prepare("SELECT COUNT(*) as n FROM posts").get() as { n: number };
  const perUser = db.prepare(
    `SELECT u.username, COUNT(p.id) as count
     FROM users u LEFT JOIN posts p ON p.user_id = u.id
     GROUP BY u.username`
  ).all();

  return res.json({ total: total.n, perUser });
});

export default router;
