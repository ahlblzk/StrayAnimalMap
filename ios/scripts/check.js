import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const required = [
  "README.md",
  "project.yml",
  "StrayAnimalMap/Info.plist",
  "StrayAnimalMap/StrayAnimalMapApp.swift",
  "StrayAnimalMap/Models/RescueModels.swift",
  "StrayAnimalMap/Services/APIClient.swift",
  "StrayAnimalMap/ViewModels/AppStore.swift",
  "StrayAnimalMap/Views/ReportView.swift",
  "StrayAnimalMap/Views/TaskBoardView.swift",
  "StrayAnimalMap/Views/ProfileView.swift",
  "StrayAnimalMap/Views/Components.swift",
];

const missing = required.filter((item) => !fs.existsSync(path.join(root, item)));
if (missing.length) {
  console.error("Missing files:");
  missing.forEach((item) => console.error(`- ${item}`));
  process.exit(1);
}

const apiSource = fs.readFileSync(path.join(root, "StrayAnimalMap/Services/APIClient.swift"), "utf8");
for (const token of ["API_BASE_URL", "submitReport", "completeTask", "URLSession"]) {
  if (!apiSource.includes(token)) {
    console.error(`Missing iOS API capability: ${token}`);
    process.exit(1);
  }
}

const storeSource = fs.readFileSync(path.join(root, "StrayAnimalMap/ViewModels/AppStore.swift"), "utf8");
for (const token of ["reports", "submitReport", "completeTask", "refresh"]) {
  if (!storeSource.includes(token)) {
    console.error(`Missing iOS store capability: ${token}`);
    process.exit(1);
  }
}

const plist = fs.readFileSync(path.join(root, "StrayAnimalMap/Info.plist"), "utf8");
if (!plist.includes("NSAllowsArbitraryLoads")) {
  console.error("Missing local HTTP allowance for API development.");
  process.exit(1);
}
if (!plist.includes("API_BASE_URL")) {
  console.error("Missing iOS API base URL configuration.");
  process.exit(1);
}

console.log("ios structure check passed.");
