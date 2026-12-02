import request from "supertest";
import { beforeEach, describe, expect, it } from "vitest";
import { app } from "../src/app";
import { prisma } from "../src/lib/prisma";

describe("Tasks API (US-01 & US-02)", () => {
  beforeEach(async () => {
    await prisma.task.deleteMany();
  });

  it("POST /api/tasks returns 400 when title is empty", async () => {
    const res = await request(app).post("/api/tasks").send({ title: "   " });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Title is required");
  });

  it("POST /api/tasks creates a task and returns 201 with id", async () => {
    const res = await request(app).post("/api/tasks").send({
      title: "Set up Prisma schema",
      priority: "high",
      assignee: "Alex",
    });
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({
      id: expect.any(Number),
      title: "Set up Prisma schema",
      status: "todo",
      priority: "high",
      assignee: "Alex",
    });
  });

  it("GET /api/tasks/:id returns 404 for a non-existent task", async () => {
    const res = await request(app).get("/api/tasks/99999");
    expect(res.status).toBe(404);
    expect(res.body.error).toBe("Task not found");
  });

  it("GET /api/tasks/:id returns 400 for a non-numeric id", async () => {
    const res = await request(app).get("/api/tasks/abc");
    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Invalid task id");
  });

  it("PUT /api/tasks/:id updates task fields", async () => {
    const created = await prisma.task.create({
      data: { title: "Old title", priority: "low" },
    });
    const res = await request(app)
      .put(`/api/tasks/${created.id}`)
      .send({ title: "New title", priority: "high" });
    expect(res.status).toBe(200);
    expect(res.body.title).toBe("New title");
    expect(res.body.priority).toBe("high");
  });

  it("DELETE /api/tasks/:id removes the task and returns 204", async () => {
    const created = await prisma.task.create({
      data: { title: "Delete me" },
    });
    const del = await request(app).delete(`/api/tasks/${created.id}`);
    expect(del.status).toBe(204);

    const check = await request(app).get(`/api/tasks/${created.id}`);
    expect(check.status).toBe(404);
  });

  it("PATCH /api/tasks/:id/status moves a task to in_progress", async () => {
    const created = await prisma.task.create({
      data: { title: "Move me", status: "todo" },
    });
    const res = await request(app)
      .patch(`/api/tasks/${created.id}/status`)
      .send({ status: "in_progress" });
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("in_progress");
  });

  it("GET /api/tasks?priority=high returns only high-priority tasks", async () => {
    await prisma.task.createMany({
      data: [
        { title: "Urgent fix", priority: "high" },
        { title: "Minor tweak", priority: "low" },
      ],
    });
    const res = await request(app).get("/api/tasks?priority=high");
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
    expect(res.body[0].title).toBe("Urgent fix");
  });

  it("GET /api/tasks?priority=urgent returns 400 with error message", async () => {
    const res = await request(app).get("/api/tasks?priority=urgent");
    expect(res.status).toBe(400);
    expect(res.body.error).toBeDefined();
  });
});
