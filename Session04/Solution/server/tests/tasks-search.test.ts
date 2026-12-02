import request from "supertest";
import { beforeEach, describe, expect, it } from "vitest";
import { app } from "../src/app";
import { prisma } from "../src/lib/prisma";

describe("US-03: Search tasks and filter by assignee", () => {
  beforeEach(async () => {
    await prisma.task.deleteMany();
    await prisma.task.createMany({
      data: [
        {
          title: "Implement auth middleware",
          description: "Validate JWT tokens on protected routes",
          status: "todo",
          priority: "high",
          assignee: "Alex",
        },
        {
          title: "Design board header",
          description: "Add auth status badge and task counters",
          status: "in_progress",
          priority: "medium",
          assignee: "Minh",
        },
        {
          title: "Write README setup",
          description: "Document Prisma commands",
          status: "done",
          priority: "low",
          assignee: "Alex",
        },
      ],
    });
  });

  it("filters tasks by case-insensitive keyword q across title and description", async () => {
    const res = await request(app).get("/api/tasks?q=AUTH");
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(2);
    const titles = res.body.map((t: { title: string }) => t.title);
    expect(titles).toContain("Implement auth middleware");
    expect(titles).toContain("Design board header");
  });

  it("filters tasks by assignee", async () => {
    const res = await request(app).get("/api/tasks?assignee=Alex");
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(2);
    expect(res.body.every((t: { assignee: string }) => t.assignee === "Alex")).toBe(true);
  });

  it("combines q and assignee filters together", async () => {
    const res = await request(app).get("/api/tasks?q=auth&assignee=Minh");
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
    expect(res.body[0].title).toBe("Design board header");
  });

  it("returns 400 when assignee exceeds 60 characters on POST", async () => {
    const longAssignee = "A".repeat(61);
    const res = await request(app).post("/api/tasks").send({
      title: "Valid task",
      assignee: longAssignee,
    });
    expect(res.status).toBe(400);
    expect(res.body.error).toBe("Assignee must be 60 characters or fewer");
  });
});
