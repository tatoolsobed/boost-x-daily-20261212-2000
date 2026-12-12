// SPDX-License-Identifier: MIT
// boost-x-daily-20261212-2000 entry validator and copier.
//
// Reads POSTS.json from MAKEFUN_BOT_DIR (default "."), validates that it
// holds 1-4 X status URLs from a single handle with distinct status ids,
// then copies the file byte-for-byte to MAKEFUN_OUTPUT_DIR (default
// "/output")/POSTS.json. Prints nothing on success; on any error prints
// "main.ts: ..." to stderr and exits 1.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

function fail(message: string): never {
  process.stderr.write(`main.ts: ${message}\n`);
  process.exit(1);
}

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const inputPath = join(botDir, "POSTS.json");

let raw: Buffer;
try {
  raw = readFileSync(inputPath);
} catch {
  fail(`cannot read ${inputPath}`);
}

if (raw.length === 0 || raw.toString("utf8").trim().length === 0) {
  fail("POSTS.json is empty");
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString("utf8"));
} catch {
  fail("POSTS.json is not valid JSON");
}

if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
  fail("POSTS.json must be a JSON object");
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail("POSTS.json must contain a \"posts\" array");
}
if (posts.length < 1 || posts.length > 4) {
  fail(`posts must contain 1-4 URLs, got ${posts.length}`);
}

const pattern = /^https:\/\/(?:x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/(\d+)$/;
const handles = new Set<string>();
const statusIds = new Set<string>();

for (const post of posts) {
  if (typeof post !== "string") {
    fail("every entry in posts must be a string URL");
  }
  const match = pattern.exec(post);
  if (!match) {
    fail(`invalid X status URL: ${post}`);
  }
  handles.add(match[1].toLowerCase());
  if (statusIds.has(match[2])) {
    fail(`duplicate status id: ${match[2]}`);
  }
  statusIds.add(match[2]);
}

if (handles.size !== 1) {
  fail("all posts must belong to the same handle");
}

try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "POSTS.json"), raw);
} catch {
  fail(`cannot write to ${outputDir}`);
}
