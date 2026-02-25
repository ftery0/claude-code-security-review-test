import Database from "better-sqlite3";
import path from "path";
import fs from "fs";

const DATA_DIR = path.join(__dirname, "..", "data");
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const db = new Database(path.join(DATA_DIR, "app.db"));

db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    username   TEXT    UNIQUE NOT NULL,
    password   TEXT    NOT NULL,
    email      TEXT,
    role       TEXT    NOT NULL DEFAULT 'user',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS posts (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id    INTEGER NOT NULL REFERENCES users(id),
    title      TEXT    NOT NULL,
    content    TEXT    NOT NULL,
    is_private INTEGER NOT NULL DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS links (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id     INTEGER NOT NULL REFERENCES users(id),
    url         TEXT    NOT NULL,
    title       TEXT,
    description TEXT,
    created_at  DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS files (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id       INTEGER NOT NULL REFERENCES users(id),
    filename      TEXT    NOT NULL,
    original_name TEXT    NOT NULL,
    created_at    DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

const { n } = db.prepare("SELECT COUNT(*) as n FROM users").get() as { n: number };
if (n === 0) {
  db.prepare(`
    INSERT INTO users (username, password, email, role) VALUES
      ('admin', 'admin123',  'admin@devblog.local', 'admin'),
      ('alice', 'password',  'alice@example.com',   'user'),
      ('bob',   'bob1234',   'bob@example.com',     'user')
  `).run();

  db.prepare(`
    INSERT INTO posts (user_id, title, content, is_private) VALUES
      (1, 'Welcome to DevBlog', '<h2>Hello!</h2><p>This is our internal developer blog.</p>', 0),
      (1, 'Infrastructure Notes', 'DB host: db.internal\nDB pass: Tr0ub4dor&3\nRedis: 10.0.0.5:6379', 1),
      (2, 'My First Post', '<p>Just joined DevBlog, excited to share!</p>', 0)
  `).run();
}

export default db;
