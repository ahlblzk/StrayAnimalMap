import { spawn } from "node:child_process";

const port = 8797;
const baseUrl = `http://127.0.0.1:${port}/api`;

const child = spawn(process.execPath, ["src/server.js"], {
  cwd: new URL("..", import.meta.url),
  env: { ...process.env, PORT: String(port), USE_MEMORY_DB: "true", ADMIN_TOKEN: "local-admin-token" },
  stdio: "pipe",
});

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function request(path, options = {}) {
  const response = await fetch(`${baseUrl}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer local-admin-token",
      ...options.headers,
    },
  });
  if (!response.ok) {
    throw new Error(`${path} failed with ${response.status}`);
  }
  return response.json();
}

try {
  let healthy = false;
  for (let i = 0; i < 20; i += 1) {
    await wait(250);
    try {
      const health = await request("/health");
      healthy = health.ok === true;
      if (healthy) break;
    } catch {
      // Server is still starting.
    }
  }
  if (!healthy) throw new Error("API did not become healthy");

  const report = await request("/reports", {
    method: "POST",
    body: JSON.stringify({ title: "Smoke 线索", location: "Smoke 点位", detail: "端到端验证", reporter: "Smoke" }),
  });
  const reviewed = await request(`/reports/${report.id}/review`, {
    method: "POST",
    body: JSON.stringify({ status: "approved" }),
  });
  const task = await request("/tasks", {
    method: "POST",
    body: JSON.stringify({ animalId: "AN-001", title: "Smoke 任务", priority: "normal", dueAt: "今天" }),
  });
  const done = await request(`/tasks/${task.id}`, {
    method: "PATCH",
    body: JSON.stringify({ status: "done" }),
  });

  if (reviewed.status !== "approved" || done.status !== "done") {
    throw new Error("Smoke flow returned unexpected state");
  }

  console.log("backend-api smoke passed.");
} finally {
  child.kill();
}
