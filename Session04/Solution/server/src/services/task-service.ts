import { prisma } from "../lib/prisma";

export type TaskStatus = "todo" | "in_progress" | "done";
export type TaskPriority = "low" | "medium" | "high";

export interface TaskFilters {
  status?: TaskStatus;
  priority?: TaskPriority;
  q?: string;
  assignee?: string;
}

export interface CreateTaskInput {
  title: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  assignee?: string;
}

export interface UpdateTaskInput {
  title?: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  assignee?: string;
}

export async function listTasks(filters: TaskFilters = {}) {
  const tasks = await prisma.task.findMany({
    where: {
      ...(filters.status ? { status: filters.status } : {}),
      ...(filters.priority ? { priority: filters.priority } : {}),
      ...(filters.assignee ? { assignee: filters.assignee } : {}),
    },
    orderBy: { createdAt: "desc" },
  });

  if (filters.q) {
    const needle = filters.q.toLowerCase();
    return tasks.filter(
      (t: { title: string; description: string }) =>
        t.title.toLowerCase().includes(needle) ||
        t.description.toLowerCase().includes(needle)
    );
  }

  return tasks;
}

export async function getTaskById(id: number) {
  return prisma.task.findUnique({ where: { id } });
}

export async function createTask(input: CreateTaskInput) {
  return prisma.task.create({
    data: {
      title: input.title,
      description: input.description ?? "",
      status: input.status ?? "todo",
      priority: input.priority ?? "medium",
      assignee: input.assignee ?? "",
    },
  });
}

export async function updateTask(id: number, input: UpdateTaskInput) {
  const existing = await prisma.task.findUnique({ where: { id } });
  if (!existing) {
    return null;
  }
  return prisma.task.update({
    where: { id },
    data: input,
  });
}

export async function updateTaskStatus(id: number, status: TaskStatus) {
  const existing = await prisma.task.findUnique({ where: { id } });
  if (!existing) {
    return null;
  }
  return prisma.task.update({
    where: { id },
    data: { status },
  });
}

export async function deleteTask(id: number) {
  const existing = await prisma.task.findUnique({ where: { id } });
  if (!existing) {
    return false;
  }
  await prisma.task.delete({ where: { id } });
  return true;
}
