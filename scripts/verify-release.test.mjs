import test from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtemp, writeFile, rm, rename, readFile } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { spawnSync } from "node:child_process";

const version = "1.2.3";
const mac = ["mac-arm64.dmg", "mac-x64.dmg"];
const linux = ["linux-x86_64.AppImage", "linux-amd64.deb"];

async function fixture(t, github = false) {
  const dir = await mkdtemp(join(tmpdir(), "td-release-"));
  t.after(() => rm(dir, { recursive: true, force: true }));
  for (const [platform, items] of [["macOS", mac], ["Linux", linux]]) {
    let rows = "";
    for (const item of items) {
      const file = "TD Terminal-" + version + "-" + item;
      await writeFile(join(dir, github ? file.replace(" ", ".") : file), file);
      rows += createHash("sha256").update(file).digest("hex") + "  " + file + "\r\n";
    }
    await writeFile(join(dir, "SHA256SUMS-" + platform + ".txt"), rows);
  }
  return dir;
}

function check(dir, v = version) {
  return spawnSync(process.execPath, ["scripts/verify-release.mjs", dir, v], {encoding:"utf8"});
}

for (const github of [false, true]) {
  test("accepts verified " + (github ? "GitHub" : "local") + " assets", async t => {
    const dir = await fixture(t, github);
    const result = check(dir);
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /Verified 4/);
    assert.match(result.stdout, /TD.Terminal-1.2.3-mac-arm64.dmg/);
  });
}

test("blocks partial or mixed releases", async t => {
  const dir = await fixture(t);
  assert.notEqual(check(dir, "../../bad").status, 0);
  assert.notEqual(check(dir, "1.2.4").status, 0);
  await rename(join(dir, "TD Terminal-1.2.3-" + mac[0]), join(dir, "TD Terminal-1.2.4-" + mac[0]));
  assert.match(check(dir).stderr, /Unexpected/);
});

test("rejects foreign uploads, including Windows installers and source bundles", async t => {
  const dir = await fixture(t);
  for (const name of ["win.exe", "build.appx", "build.msix", "source.zip", "SHA256SUMS-Windows.txt", ".env"]) {
    await writeFile(join(dir, name), "unexpected");
    assert.match(check(dir).stderr, /Unexpected/);
    await rm(join(dir, name));
  }
});

test("checks payload bytes and rejects empty, duplicate or unsafe entries", async t => {
  const dir = await fixture(t);
  const manifest = join(dir, "SHA256SUMS-macOS.txt");
  const content = await readFile(manifest, "utf8");
  const first = content.split("\n")[0];
  for (const invalid of ["", first, first + "\n" + first, content.replace("TD ", "../TD "), content.replace("mac-arm64", "linux-arm64")]) {
    await writeFile(manifest, invalid);
    assert.match(check(dir).stderr, /checksum|manifest/i);
  }
  await writeFile(manifest, content);
  await writeFile(join(dir, "TD Terminal-1.2.3-" + mac[0]), "truncated");
  assert.match(check(dir).stderr, /mismatch/i);
});

test("the public readme links Windows to the Store without offering checkout", async () => {
  const readme = await readFile("README.md", "utf8");
  assert.ok(readme.includes("https://apps.microsoft.com/detail/9N3DJZMN7X0K"));
  for (const word of ["macOS", "Apple Silicon", "Intel", "AppImage", "DEB", "FREE", "PRO", "Linux"]) assert.ok(readme.includes(word));
  assert.doesNotMatch(readme, /squeezy|checkout|10 EUR/i);
});
