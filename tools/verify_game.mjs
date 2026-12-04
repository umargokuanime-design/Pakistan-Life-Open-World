import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import assert from "node:assert/strict";

const html = fs.readFileSync("index.html", "utf8");
assert.ok(html.length > 10000, "index.html unexpectedly small");
const match = html.match(/<script type="module">([\\s\\S]*?)<\\/script>/);
assert.ok(match, "main module script missing");
const required = [
  "WebGLRenderer", "ACESFilmicToneMapping", "PCFSoftShadowMap",
  "DirectionalLight", "CapsuleGeometry", "function jump()",
  "function interact()", "function foodDisplay", "CanvasTexture",
  "addEventListener('resize'"
];
for (const token of required) assert.ok(match[1].includes(token), `missing game feature: ${token}`);
const temp = path.join(os.tmpdir(), "pakistan-life-module-check.mjs");
fs.writeFileSync(temp, match[1]);
const check = spawnSync(process.execPath, ["--check", temp], { encoding: "utf8" });
assert.equal(check.status, 0, check.stderr || check.stdout || "JavaScript syntax check failed");
console.log("PASS: HTML/module structure, required game systems and JavaScript syntax");
