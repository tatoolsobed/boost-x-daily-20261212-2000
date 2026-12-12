// Entry program for the make.fun "Boost make.fun's newest posts on X"
// bounty (boost-x-daily-20261212-2000).
//
// The house reads POSTS.json from this repository itself, so this
// program only has to prove the list is well formed and hand an exact
// copy of the file to the output directory. It uses nothing beyond
// Node's standard library, touches no network and reads no clock, so
// two runs over the same repository write the same bytes.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const postsPath = join(botDir, "POSTS.json");

// Every failure leaves through here: one clear line on stderr, exit 1.
function fail(reason: string): never {
  process.stderr.write(`main.ts: ${reason}\n`);
  process.exit(1);
}

let raw: Buffer;
try {
  raw = readFileSync(postsPath);
} catch {
  fail(`cannot read ${postsPath}`);
}

let parsed: unknown;
if (raw.length === 0 || raw.toString("utf8").trim() === "") {
  fail("POSTS.json is empty");
}
try {
  parsed = JSON.parse(raw.toString("utf8"));
} catch {
  fail("POSTS.json is not valid JSON");
}

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  fail('POSTS.json must be an object like {"posts": [...]}');
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail("POSTS.json needs a posts array");
}
if (posts.length < 1 || posts.length > 4) {
  fail(`posts must name between 1 and 4 addresses, found ${posts.length}`);
}

// One shape only: an X post address whose id is digits, nothing after.
const addressPattern =
  /^https:\/\/(?:x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/(\d+)$/;

const seenIds = new Set<string>();
let handle: string | null = null;

for (const entry of posts) {
  if (typeof entry !== "string") {
    fail("every post address must be a string");
  }
  const match = addressPattern.exec(entry);
  if (match === null) {
    fail(`not an X post address: ${entry}`);
  }
  const [, entryHandle, statusId] = match;
  if (handle === null) {
    handle = entryHandle;
  } else if (entryHandle !== handle) {
    fail("all posts must come from one X account");
  }
  if (seenIds.has(statusId)) {
    fail(`post ${statusId} is listed twice`);
  }
  seenIds.add(statusId);
}

// The list passed every check: copy the file across byte for byte.
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), raw);
