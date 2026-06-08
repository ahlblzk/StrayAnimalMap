import "dotenv/config";
import cors from "cors";
import express from "express";
import { requireAdmin } from "./middleware/auth.js";
import { MemoryRepository } from "./repositories/memoryRepository.js";
import { PostgresRepository } from "./repositories/postgresRepository.js";

const app = express();
const repo = process.env.USE_MEMORY_DB === "false" && process.env.DATABASE_URL
  ? new PostgresRepository(process.env.DATABASE_URL)
  : new MemoryRepository();
const port = Number(process.env.PORT || 8787);

app.use(cors());
app.use(express.json({ limit: "5mb" }));

const asyncRoute = (handler) => async (req, res, next) => {
  try {
    await handler(req, res);
  } catch (error) {
    next(error);
  }
};

app.get("/api/health", asyncRoute(async (_req, res) => {
  if (repo.health) await repo.health();
  res.json({ ok: true, repository: repo.constructor.name });
}));
app.get("/api/dashboard", asyncRoute(async (_req, res) => res.json(await repo.dashboard())));

for (const kind of ["animals", "reports", "tasks", "feed", "users"]) {
  app.get(`/api/${kind}`, asyncRoute(async (req, res) => res.json(await repo.list(kind, req.query))));
}

app.post("/api/animals", requireAdmin, asyncRoute(async (req, res) => res.status(201).json(await repo.create("animals", req.body, "AN"))));
app.patch("/api/animals/:id", requireAdmin, asyncRoute(async (req, res) => {
  const item = await repo.update("animals", req.params.id, req.body);
  return item ? res.json(item) : res.status(404).json({ error: "animal_not_found" });
}));

app.post("/api/reports", asyncRoute(async (req, res) => {
  const report = await repo.create("reports", { status: "pending", ...req.body }, "RP");
  res.status(201).json(report);
}));
app.post("/api/reports/:id/review", requireAdmin, asyncRoute(async (req, res) => {
  const status = req.body.status === "rejected" ? "rejected" : "approved";
  const report = await repo.update("reports", req.params.id, { status, reviewNote: req.body.reviewNote || "" });
  return report ? res.json(report) : res.status(404).json({ error: "report_not_found" });
}));

app.post("/api/tasks", requireAdmin, asyncRoute(async (req, res) => res.status(201).json(await repo.create("tasks", { status: "open", ...req.body }, "TK"))));
app.patch("/api/tasks/:id", requireAdmin, asyncRoute(async (req, res) => {
  const task = await repo.update("tasks", req.params.id, req.body);
  return task ? res.json(task) : res.status(404).json({ error: "task_not_found" });
}));

app.patch("/api/feed/:id", requireAdmin, asyncRoute(async (req, res) => {
  const post = await repo.update("feed", req.params.id, req.body);
  return post ? res.json(post) : res.status(404).json({ error: "post_not_found" });
}));

app.patch("/api/users/:id", requireAdmin, asyncRoute(async (req, res) => {
  const user = await repo.update("users", req.params.id, req.body);
  return user ? res.json(user) : res.status(404).json({ error: "user_not_found" });
}));

app.get("/api/audit-logs", requireAdmin, asyncRoute(async (_req, res) => res.json(await repo.list("auditLogs"))));

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ error: "internal_server_error" });
});

app.listen(port, () => {
  console.log(`Stray Animal Map API listening on http://localhost:${port}/api`);
});

export { app, repo };
