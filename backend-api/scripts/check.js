import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const required = [
  "package.json",
  ".env.example",
  "src/server.js",
  "scripts/smoke.js",
  "src/data/seed.js",
  "src/repositories/memoryRepository.js",
  "src/repositories/postgresRepository.js",
  "src/middleware/auth.js",
  "../contracts/openapi.yaml"
];

const missing = required.filter((item) => !fs.existsSync(path.resolve(root, item)));
if (missing.length) {
  console.error("Missing files:");
  missing.forEach((item) => console.error(`- ${item}`));
  process.exit(1);
}

const server = fs.readFileSync(path.join(root, "src/server.js"), "utf8");
for (const route of ["/api/health", "/api/dashboard", "/api/animals", "/api/reports", "/api/tasks", "/api/feed", "/api/users"]) {
  if (!server.includes(route)) {
    console.error(`Missing API route: ${route}`);
    process.exit(1);
  }
}

console.log("backend-api structure check passed.");
