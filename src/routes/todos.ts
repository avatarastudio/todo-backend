import { Router } from "express";
import mongoose from "mongoose";
import { TodoModel } from "../models/Todo.js";

export const todosRouter = Router();

todosRouter.get("/", async (_req, res) => {
  const todos = await TodoModel.find().sort({ createdAt: -1 }).lean();
  res.json(todos);
});

todosRouter.post("/", async (req, res) => {
  const text = typeof req.body?.text === "string" ? req.body.text.trim() : "";
  if (!text) {
    res.status(400).json({ error: "text is required" });
    return;
  }

  const created = await TodoModel.create({ text });
  res.status(201).json(created);
});

todosRouter.patch("/:id", async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    res.status(400).json({ error: "invalid id" });
    return;
  }

  const update: { text?: string; completed?: boolean } = {};

  if (req.body?.text !== undefined) {
    if (typeof req.body.text !== "string" || !req.body.text.trim()) {
      res.status(400).json({ error: "text must be a non-empty string" });
      return;
    }
    update.text = req.body.text.trim();
  }

  if (req.body?.completed !== undefined) {
    if (typeof req.body.completed !== "boolean") {
      res.status(400).json({ error: "completed must be boolean" });
      return;
    }
    update.completed = req.body.completed;
  }

  const updated = await TodoModel.findByIdAndUpdate(id, update, { new: true });
  if (!updated) {
    res.status(404).json({ error: "not found" });
    return;
  }
  res.json(updated);
});

todosRouter.delete("/:id", async (req, res) => {
  const { id } = req.params;
  if (!mongoose.isValidObjectId(id)) {
    res.status(400).json({ error: "invalid id" });
    return;
  }

  const deleted = await TodoModel.findByIdAndDelete(id);
  if (!deleted) {
    res.status(404).json({ error: "not found" });
    return;
  }

  res.status(204).send();
});

