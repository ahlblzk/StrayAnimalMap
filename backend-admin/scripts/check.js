import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const required = [
  "index.html",
  "package.json",
  ".env.example",
  "vite.config.js",
  "src/main.js",
  "src/App.vue",
  "src/router/index.js",
  "src/stores/app.js",
  "src/services/api.js",
  "src/styles/theme.css",
];

const missing = required.filter((item) => !fs.existsSync(path.join(root, item)));
if (missing.length) {
  console.error("Missing files:");
  for (const item of missing) console.error(`- ${item}`);
  process.exit(1);
}

const mainSource = fs.readFileSync(path.join(root, "src/main.js"), "utf8");
if (!mainSource.includes("useAdminStore(pinia).refreshAll()")) {
  console.error("Expected src/main.js to initialize the Pinia admin store.");
  process.exit(1);
}

const routeSource = fs.readFileSync(path.join(root, "src/router/routes.js"), "utf8");
for (const route of ["/", "/animals", "/reports", "/tasks", "/feed", "/users", "/settings", "/login"]) {
  if (!routeSource.includes(route)) {
    console.error(`Missing route declaration: ${route}`);
    process.exit(1);
  }
}

console.log("backend-admin structure check passed.");
