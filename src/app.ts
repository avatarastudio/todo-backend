import cors from "cors";
import express from "express";
import { todosRouter } from "./routes/todos.js";

export function createApp(params: { corsOrigin: string }) {
  const app = express();

  app.use(
    cors({
      origin: params.corsOrigin,
      credentials: false,
    }),
  );
  app.use(express.json());

  app.get("/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.use("/api/todos", todosRouter);

  app.use((req, res) => {
    res.status(404).json({ error: "not found", path: req.path });
  });

  return app;
}

