import express from "express";
import cors from "cors";
import path from "path";
import authRouter from "./routes/auth";
import postsRouter from "./routes/posts";
import linksRouter from "./routes/links";
import filesRouter from "./routes/files";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(
  cors({
    origin: "*",
    credentials: true,
  })
);

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "..", "uploads")));

app.use("/api/auth", authRouter);
app.use("/api/posts", postsRouter);
app.use("/api/links", linksRouter);
app.use("/api/files", filesRouter);

app.use(
  (
    err: Error,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction
  ) => {
    res.status(500).json({
      error: err.message,
      stack: err.stack,
    });
  }
);

app.listen(PORT, () => {
  console.log(`DevBlog API running on http://localhost:${PORT}`);
});

export default app;
