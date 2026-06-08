const fs = require("fs");
const path = require("path");

const root = path.resolve(__dirname, "..");
const errors = [];

function exists(relativePath) {
  return fs.existsSync(path.join(root, relativePath));
}

function readJson(relativePath) {
  const file = path.join(root, relativePath);
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (error) {
    errors.push(`${relativePath}: invalid JSON (${error.message})`);
    return null;
  }
}

function assert(condition, message) {
  if (!condition) errors.push(message);
}

function walk(dir, matcher, output = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const absolute = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(absolute, matcher, output);
    } else if (matcher(absolute)) {
      output.push(absolute);
    }
  }
  return output;
}

const app = readJson("app.json");
const project = readJson("project.config.json");
const rules = readJson("database.rules.json");
assert(exists("config/cloud.js"), "config/cloud.js: missing cloud environment config");

if (app) {
  assert(Array.isArray(app.pages) && app.pages.length >= 6, "app.json: expected at least 6 pages");
  for (const page of app.pages || []) {
    for (const extension of ["js", "json", "wxml", "wxss"]) {
      assert(exists(`${page}.${extension}`), `${page}.${extension}: missing page file`);
    }
  }

  const tabBar = app.tabBar && app.tabBar.list;
  assert(Array.isArray(tabBar) && tabBar.length === 5, "app.json: expected 5 tabBar items");
  for (const item of tabBar || []) {
    assert(app.pages.includes(item.pagePath), `tabBar ${item.text}: pagePath is not declared in pages`);
    assert(exists(item.iconPath), `tabBar ${item.text}: missing iconPath ${item.iconPath}`);
    assert(exists(item.selectedIconPath), `tabBar ${item.text}: missing selectedIconPath ${item.selectedIconPath}`);
  }

  assert(
    Array.isArray(app.requiredPrivateInfos) && app.requiredPrivateInfos.includes("getLocation"),
    "app.json: requiredPrivateInfos must include getLocation"
  );
  assert(app.permission && app.permission["scope.userLocation"], "app.json: missing userLocation permission reason");
}

if (project) {
  assert(project.cloudfunctionRoot === "cloudfunctions/", "project.config.json: cloudfunctionRoot should be cloudfunctions/");
  assert(project.miniprogramRoot === "./", "project.config.json: miniprogramRoot should be ./");
}

const requiredCollections = ["animals", "tasks", "posts", "reports", "sightings", "users"];
if (rules) {
  for (const collection of requiredCollections) {
    assert(rules[collection], `database.rules.json: missing ${collection} rules`);
  }
}

const requiredFunctions = ["login", "initData", "reportAnimal", "updateTask", "toggleFollow", "addSighting"];
for (const fn of requiredFunctions) {
  assert(exists(`cloudfunctions/${fn}/index.js`), `cloudfunctions/${fn}/index.js: missing`);
  assert(exists(`cloudfunctions/${fn}/package.json`), `cloudfunctions/${fn}/package.json: missing`);
  assert(exists(`cloudfunctions/${fn}/package-lock.json`), `cloudfunctions/${fn}/package-lock.json: missing; run npm run prepare:cloud`);
  const pkg = readJson(`cloudfunctions/${fn}/package.json`);
  const lock = readJson(`cloudfunctions/${fn}/package-lock.json`);
  if (pkg) {
    assert(pkg.name === fn, `cloudfunctions/${fn}: package name should be ${fn}`);
    assert(pkg.dependencies && pkg.dependencies["wx-server-sdk"], `cloudfunctions/${fn}: missing wx-server-sdk dependency`);
  }
  if (lock) {
    assert(lock.name === fn, `cloudfunctions/${fn}: lockfile package name should be ${fn}`);
    assert(
      lock.packages && lock.packages[""] && lock.packages[""].dependencies && lock.packages[""].dependencies["wx-server-sdk"],
      `cloudfunctions/${fn}: lockfile missing wx-server-sdk dependency`
    );
  }
}

for (const file of walk(path.join(root, "pages"), (name) => name.endsWith(".wxml"))) {
  const relative = path.relative(root, file).replace(/\\/g, "/");
  const content = fs.readFileSync(file, "utf8");
  const mustacheCalls = content.match(/\{\{[^}]*\w+\([^}]*\)[^}]*\}\}/g) || [];
  assert(mustacheCalls.length === 0, `${relative}: WXML mustache function calls are not supported: ${mustacheCalls.join(", ")}`);
}

const sourceDirs = ["app.js", "pages", "utils", "cloudfunctions"];
const sourceFiles = sourceDirs.flatMap((entry) => {
  const absolute = path.join(root, entry);
  if (!fs.existsSync(absolute)) return [];
  if (fs.statSync(absolute).isFile()) return [absolute];
  return walk(absolute, (name) => name.endsWith(".js"));
});

for (const file of sourceFiles) {
  const relative = path.relative(root, file).replace(/\\/g, "/");
  const content = fs.readFileSync(file, "utf8");
  assert(!content.includes("db.command.unshift"), `${relative}: avoid db.command.unshift for compatibility`);
}

if (errors.length) {
  console.error(`Mini-program validation failed (${errors.length}):`);
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exit(1);
}

console.log("Mini-program validation passed.");
