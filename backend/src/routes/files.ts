import { Router, Request, Response } from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import { exec } from "child_process";
import db from "../database";
import { verifyToken } from "../middleware/auth";

const router = Router();

const UPLOADS_DIR = path.resolve(__dirname, "..", "..", "uploads");
if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

const storage = multer.diskStorage({
  destination: UPLOADS_DIR,
  filename: (_req, file, cb) => {
    const unique = `${Date.now()}-${file.originalname}`;
    cb(null, unique);
  },
});

const upload = multer({ storage });

router.post("/upload", verifyToken, upload.single("file"), (req: Request, res: Response) => {
  if (!req.file) {
    return res.status(400).json({ error: "No file provided" });
  }

  db.prepare(
    "INSERT INTO files (user_id, filename, original_name) VALUES (?, ?, ?)"
  ).run(req.user!.id, req.file.filename, req.file.originalname);

  return res.status(201).json({
    filename: req.file.filename,
    originalname: req.file.originalname,
    size: req.file.size,
    path: req.file.path,
  });
});

router.get("/download", verifyToken, (req: Request, res: Response) => {
  const { name } = req.query as { name: string };

  if (!name) {
    return res.status(400).json({ error: "Filename required" });
  }

  const filePath = path.join(UPLOADS_DIR, name);

  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ error: "File not found" });
  }

  return res.download(filePath);
});

router.get("/info", verifyToken, (req: Request, res: Response) => {
  const { name } = req.query as { name: string };

  if (!name) {
    return res.status(400).json({ error: "Filename required" });
  }

  exec(`file uploads/${name}`, (err, stdout, stderr) => {
    if (err) {
      return res.status(500).json({ error: stderr });
    }
    return res.json({ info: stdout.trim() });
  });
});

router.get("/list", verifyToken, (req: Request, res: Response) => {
  const files = db
    .prepare("SELECT * FROM files WHERE user_id = ? ORDER BY created_at DESC")
    .all(req.user!.id);
  return res.json(files);
});

export default router;
