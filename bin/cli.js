#!/usr/bin/env node
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const usage = "Usage: meisdalen-express <project-name> [--no-install]";
const args = process.argv.slice(2);
const noInstall = args.includes("--no-install");
const positional = args.filter((arg) => arg !== "--no-install");
if (positional.length !== 1 || ["--help", "-h"].includes(positional[0])) {
  console.log(usage);
  process.exit(positional.length === 1 && ["--help", "-h"].includes(positional[0]) ? 0 : 1);
}

const name = positional[0];
if (!/^[a-z0-9][a-z0-9._-]*$/.test(name) || name === "." || name === "..") {
  console.error("Use a lowercase npm-compatible project name (letters, digits, dots, hyphens, underscores).");
  process.exit(1);
}
const target = resolve(process.cwd(), name);
if (existsSync(target)) {
  console.error(`Refusing to overwrite existing path: ${target}`);
  process.exit(1);
}
const source = join(dirname(fileURLToPath(import.meta.url)), "..", "template");
mkdirSync(target);
try {
  cpSync(source, target, { recursive: true });
  const pkgPath = join(target, "package.json");
  const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
  pkg.name = name;
  writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + "\n");
} catch (err) {
  rmSync(target, { recursive: true, force: true });
  throw err;
}
console.log(`Created ${name}`);
if (!noInstall) {
  try {
    execFileSync(process.platform === "win32" ? "npm.cmd" : "npm", ["install"], { cwd: target, stdio: "inherit" });
  } catch (err) {
    console.error("npm install failed; the project files have been kept. Run npm install inside the project.");
    process.exit(1);
  }
}
console.log(`\nNext steps:\n  cd ${name}\n  ${noInstall ? "npm install\n  " : ""}npm run dev`);
