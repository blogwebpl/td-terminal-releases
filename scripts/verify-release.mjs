#!/usr/bin/env node
// Read-only preflight for a local review directory or assets fetched from a draft.
import { createHash } from "node:crypto";
import { createReadStream } from "node:fs";
import { readdir, readFile, stat } from "node:fs/promises";
import { join } from "node:path";

function assetName(name) {
  // GitHub normalizes spaces in release asset names to dots.
  return name.replace(/^TD Terminal-/, "TD.Terminal-");
}

async function sha256(path) {
  const digest = createHash("sha256");
  for await (const chunk of createReadStream(path)) digest.update(chunk);
  return digest.digest("hex");
}

async function verify(dir, version) {
  if (!dir || !/^\d+\.\d+\.\d+$/.test(version)) {
    throw Error("Usage: node scripts/verify-release.mjs <review-directory> <major.minor.patch>");
  }
  const plan = new Map([
    ["SHA256SUMS-macOS.txt", ["mac-arm64.dmg", "mac-x64.dmg"]],
    ["SHA256SUMS-Linux.txt", ["linux-amd64.deb", "linux-x86_64.AppImage"]],
  ]);
  const prefix = "TD.Terminal-" + version + "-";
  const expected = new Set([...plan.keys(), ...[...plan.values()].flat().map(x => prefix + x)]);
  const paths = new Map();
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const name = assetName(entry.name);
    if (!entry.isFile() || !expected.delete(name)) throw Error("Unexpected entry: " + entry.name);
    paths.set(name, join(dir, entry.name));
  }
  if (expected.size) throw Error("Missing assets: " + [...expected].join(", "));
  const verified = [];
  for (const [file, suffixes] of plan) {
    const manifest = paths.get(file);
    if ((await stat(manifest)).size > 4096) throw Error("Oversized manifest " + file);
    const remaining = new Set(suffixes.map(suffix => prefix + suffix));
    const lines = (await readFile(manifest, "utf8")).trimEnd().split(/\r?\n/);
    for (const line of lines) {
      const match = /^([a-f0-9]{64})  (.+)$/.exec(line);
      const name = match && assetName(match[2]);
      if (!name || !remaining.delete(name)) throw Error("Invalid checksum entry in " + file);
      const path = paths.get(name);
      if (!(await stat(path)).size || await sha256(path) !== match[1]) throw Error("SHA-256 mismatch for " + name);
      verified.push(name);
    }
    if (remaining.size) throw Error("Incomplete manifest " + file);
  }
  console.log("Verified " + verified.length + " installers for v" + version);
  for (const name of verified) {
    console.log("https://github.com/blogwebpl/td-terminal-releases/releases/download/v" + version + "/" + name);
  }
}

try {
  await verify(process.argv[2], process.argv[3]);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
