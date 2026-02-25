import { Router, Request, Response } from "express";
import db from "../database";
import { verifyToken } from "../middleware/auth";
import { Link } from "../types";

const router = Router();

router.get("/", verifyToken, (req: Request, res: Response) => {
  const links = db
    .prepare("SELECT * FROM links WHERE user_id = ? ORDER BY created_at DESC")
    .all(req.user!.id) as Link[];
  return res.json(links);
});

router.post("/preview", verifyToken, async (req: Request, res: Response) => {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({ error: "URL is required" });
  }

  try {
    const response = await fetch(url, {
      headers: { "User-Agent": "DevBlog/1.0 Link Preview Bot" },
      signal: AbortSignal.timeout(5000),
    });

    const html = await response.text();

    const title =
      html.match(/<title[^>]*>([^<]+)<\/title>/i)?.[1]?.trim() ?? "";
    const description =
      html.match(
        /<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)/i
      )?.[1]?.trim() ?? "";
    const ogImage =
      html.match(
        /<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)/i
      )?.[1]?.trim() ?? "";

    const result = db
      .prepare(
        "INSERT INTO links (user_id, url, title, description) VALUES (?, ?, ?, ?)"
      )
      .run(req.user!.id, url, title, description);

    return res.status(201).json({
      id: result.lastInsertRowid,
      url,
      title,
      description,
      image: ogImage,
    });
  } catch (err: any) {
    return res.status(400).json({ error: `Failed to fetch: ${err.message}` });
  }
});

router.delete("/:id", verifyToken, (req: Request, res: Response) => {
  db.prepare("DELETE FROM links WHERE id = ? AND user_id = ?").run(
    req.params.id,
    req.user!.id
  );
  return res.json({ message: "Deleted" });
});

export default router;
