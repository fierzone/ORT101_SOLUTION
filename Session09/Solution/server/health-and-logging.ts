import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import crypto from "node:crypto";
import pino from "pino";
import { PrismaClient } from "@prisma/client";

// 1. Fail-fast environment variable validation
const REQUIRED_ENV = ["DATABASE_URL", "JWT_SECRET", "CORS_ORIGIN"] as const;
for (const key of REQUIRED_ENV) {
  if (!process.env[key] || process.env[key]!.trim() === "") {
    console.error(`FATAL: Missing required environment variable: ${key}`);
    process.exit(1);
  }
}

export const logger = pino({
  level: process.env.LOG_LEVEL || "info",
  redact: ["req.headers.authorization", "req.headers.cookie"],
});

const prisma = new PrismaClient();
export const app = express();

// 2. Strict CORS restricted to frontend URL
app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  })
);
app.use(express.json());

// 3. Structured JSON request logging with requestId
app.use((req: Request, res: Response, next: NextFunction) => {
  const requestId = (req.headers["x-request-id"] as string) || `req_${crypto.randomBytes(6).toString("hex")}`;
  (req as any).requestId = requestId;
  res.setHeader("x-request-id", requestId);
  const start = Date.now();

  res.on("finish", () => {
    logger.info({
      requestId,
      method: req.method,
      path: req.originalUrl,
      status: res.statusCode,
      durationMs: Date.now() - start,
    });
  });

  next();
});

// 4. Health check endpoint verifying database connectivity
app.get("/health", async (_req: Request, res: Response) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.status(200).json({ status: "ok", db: "ok" });
  } catch (err) {
    logger.error({ err }, "Health check failed: database unreachable");
    res.status(503).json({ status: "error", db: "error" });
  }
});

// 5. Global error handler: log stack trace server-side only, return safe JSON to client
app.use((err: Error, req: Request, res: Response, _next: NextFunction) => {
  const requestId = (req as any).requestId || "unknown";
  logger.error({ err, requestId, path: req.originalUrl }, "Unhandled server error");
  res.status(500).json({ error: "Internal error", requestId });
});
