const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const root = path.resolve(__dirname, "..");
const cloudRoot = path.join(root, "cloudfunctions");

const functions = fs
  .readdirSync(cloudRoot, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort();
const npmCommand = process.platform === "win32" ? process.env.ComSpec || "cmd.exe" : "npm";
const npmArgs =
  process.platform === "win32"
    ? ["/d", "/s", "/c", "npm", "install", "--package-lock-only", "--ignore-scripts", "--no-audit", "--no-fund"]
    : ["install", "--package-lock-only", "--ignore-scripts", "--no-audit", "--no-fund"];

if (!functions.length) {
  console.error("No cloud functions found.");
  process.exit(1);
}

for (const name of functions) {
  const cwd = path.join(cloudRoot, name);
  const pkg = path.join(cwd, "package.json");
  if (!fs.existsSync(pkg)) {
    console.error(`${name}: missing package.json`);
    process.exit(1);
  }

  console.log(`Preparing ${name}...`);
  const result = spawnSync(
    npmCommand,
    npmArgs,
    {
      cwd,
      stdio: "inherit",
    }
  );

  if (result.status !== 0) {
    console.error(`${name}: npm install --package-lock-only failed`);
    process.exit(result.status || 1);
  }
}

console.log("Cloud function lockfiles are ready.");
