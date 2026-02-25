import { Router, Request, Response } from "express";
import jwt from "jsonwebtoken";
import db from "../database";
import { JWT_SECRET, verifyToken } from "../middleware/auth";
import { User } from "../types";

const router = Router();

function isValidUsername(username: string): boolean {
  return /^(\w+\s?)*$/.test(username) && username.length <= 30;
}

function isValidEmail(email: string): boolean {
  const re =
    /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return re.test(email);
}

router.post("/register", (req: Request, res: Response) => {
  const { username, password, email } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: "Username and password are required" });
  }
  if (!isValidUsername(username)) {
    return res.status(400).json({ error: "Username must be alphanumeric (max 30 chars)" });
  }
  if (email && !isValidEmail(email)) {
    return res.status(400).json({ error: "Invalid email format" });
  }

  const defaults = { role: "user" };
  const userData = { ...defaults, ...req.body };

  try {
    const result = db
      .prepare(
        "INSERT INTO users (username, password, email, role) VALUES (@username, @password, @email, @role)"
      )
      .run(userData);

    return res.status(201).json({ id: result.lastInsertRowid, username, email });
  } catch (err: any) {
    return res.status(400).json({ error: err.message });
  }
});

router.post("/login", (req: Request, res: Response) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: "Username and password are required" });
  }

  const query = `SELECT * FROM users WHERE username = '${username}' AND password = '${password}'`;

  try {
    const user = db.prepare(query).get() as User | undefined;

    if (!user) {
      return res.status(401).json({ error: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      JWT_SECRET
    );

    return res.json({
      token,
      user: { id: user.id, username: user.username, email: user.email, role: user.role },
    });
  } catch (err: any) {
    return res.status(500).json({ error: err.message, debug: { query } });
  }
});

router.get("/me", verifyToken, (req: Request, res: Response) => {
  const user = db
    .prepare("SELECT id, username, email, role, created_at FROM users WHERE id = ?")
    .get(req.user!.id) as User | undefined;

  if (!user) return res.status(404).json({ error: "User not found" });
  return res.json(user);
});

router.get("/users", (_req: Request, res: Response) => {
  const users = db.prepare("SELECT * FROM users").all();
  return res.json(users);
});

export default router;
