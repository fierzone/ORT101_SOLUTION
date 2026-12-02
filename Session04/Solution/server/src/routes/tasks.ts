import { Router } from "express";
import { z } from "zod";
import {
  createTask,
  deleteTask,
  getTaskById,
  listTasks,
  updateTask,
  updateTaskStatus,
} from "../services/task-service";

const statusSchema = z.enum(["todo", "in_progress", "done"]);
const prioritySchema = z.enum(["low", "medium", "high"]);

const listQuerySchema = z.object({
  status: statusSchema.optional(),
  priority: prioritySchema.optional(),
  q: z.string().trim().max(120).optional(),
  assignee: z.string().trim().max(60).optional(),
});

const createTaskSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(120, "Title must be 120 characters or fewer"),
  description: z.string().trim().max(1000, "Description must be 1000 characters or fewer").optional(),
  status: statusSchema.optional(),
  priority: prioritySchema.optional(),
  assignee: z.string().trim().max(60, "Assignee must be 60 characters or fewer").optional(),
});

const updateTaskSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(120, "Title must be 120 characters or fewer").optional(),
  description: z.string().trim().max(1000, "Description must be 1000 characters or fewer").optional(),
  status: statusSchema.optional(),
  priority: prioritySchema.optional(),
  assignee: z.string().trim().max(60, "Assignee must be 60 characters or fewer").optional(),
});

const updateStatusSchema = z.object({
  status: statusSchema,
});

function parseId(raw: string): number | null {
  const id = Number(raw);
  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }
  return id;
}

export const tasksRouter = Router();

tasksRouter.get("/", async (req, res, next) => {
  try {
    const parsed = listQuerySchema.safeParse({
      status: req.query.status || undefined,
      priority: req.query.priority || undefined,
      q: typeof req.query.q === "string" && req.query.q.trim() ? req.query.q : undefined,
      assignee:
        typeof req.query.assignee === "string" && req.query.assignee.trim()
          ? req.query.assignee
          : undefined,
    });
    if (!parsed.success) {
      const message = parsed.error.issues[0]?.message ?? "Invalid filter parameters";
      res.status(400).json({ error: message });
      return;
    }
    const tasks = await listTasks(parsed.data);
    res.json(tasks);
  } catch (err) {
    next(err);
  }
});

tasksRouter.get("/:id", async (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    if (id === null) {
      res.status(400).json({ error: "Invalid task id" });
      return;
    }
    const task = await getTaskById(id);
    if (!task) {
      res.status(404).json({ error: "Task not found" });
      return;
    }
    res.json(task);
  } catch (err) {
    next(err);
  }
});

tasksRouter.post("/", async (req, res, next) => {
  try {
    const parsed = createTaskSchema.safeParse(req.body);
    if (!parsed.success) {
      const message = parsed.error.issues[0]?.message ?? "Invalid task data";
      res.status(400).json({ error: message });
      return;
    }
    const created = await createTask(parsed.data);
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

tasksRouter.put("/:id", async (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    if (id === null) {
      res.status(400).json({ error: "Invalid task id" });
      return;
    }
    const parsed = updateTaskSchema.safeParse(req.body);
    if (!parsed.success) {
      const message = parsed.error.issues[0]?.message ?? "Invalid task data";
      res.status(400).json({ error: message });
      return;
    }
    const updated = await updateTask(id, parsed.data);
    if (!updated) {
      res.status(404).json({ error: "Task not found" });
      return;
    }
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

tasksRouter.patch("/:id/status", async (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    if (id === null) {
      res.status(400).json({ error: "Invalid task id" });
      return;
    }
    const parsed = updateStatusSchema.safeParse(req.body);
    if (!parsed.success) {
      const message = parsed.error.issues[0]?.message ?? "Invalid status";
      res.status(400).json({ error: message });
      return;
    }
    const updated = await updateTaskStatus(id, parsed.data.status);
    if (!updated) {
      res.status(404).json({ error: "Task not found" });
      return;
    }
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

tasksRouter.delete("/:id", async (req, res, next) => {
  try {
    const id = parseId(req.params.id);
    if (id === null) {
      res.status(400).json({ error: "Invalid task id" });
      return;
    }
    const deleted = await deleteTask(id);
    if (!deleted) {
      res.status(404).json({ error: "Task not found" });
      return;
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});
