import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const inputPath = join(botDir, "POSTS.json");
const outputPath = join(outputDir, "POSTS.json");

let raw: Buffer;
try {
  raw = readFileSync(inputPath);
} catch {
  fail(`cannot read POSTS.json at ${inputPath}`);
}

if (raw.toString("utf8").trim().length === 0) {
  fail("POSTS.json is empty");
}

let data: unknown;
try {
  data = JSON.parse(raw.toString("utf8"));
} catch {
  fail("POSTS.json is not valid JSON");
}

if (typeof data !== "object" || data === null || Array.isArray(data)) {
  fail("POSTS.json must contain a JSON object");
}

const posts = (data as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail('POSTS.json must have a "posts" array');
}
if (posts.length < 1 || posts.length > 4) {
  fail(`"posts" must contain between 1 and 4 URLs, got ${posts.length}`);
}

const seenIds = new Set<string>();
let expectedHandle: string | null = null;

for (const post of posts) {
  if (typeof post !== "string") {
    fail("every entry in \"posts\" must be a string URL");
  }

  let url: URL;
  try {
    url = new URL(post);
  } catch {
    fail(`invalid URL: ${post}`);
  }

  if (url.protocol !== "https:") {
    fail(`URL must use https: ${post}`);
  }
  if (url.hostname !== "x.com" && url.hostname !== "twitter.com") {
    fail(`URL host must be x.com or twitter.com: ${post}`);
  }

  const match = /^\/([A-Za-z0-9_]{1,15})\/status\/([0-9]+)\/?$/.exec(url.pathname);
  if (!match) {
    fail(`URL must look like https://x.com/<handle>/status/<id>: ${post}`);
  }

  const handle = match[1].toLowerCase();
  const statusId = match[2];

  if (expectedHandle === null) {
    expectedHandle = handle;
  } else if (handle !== expectedHandle) {
    fail(`all posts must belong to the same handle, found @${match[1]} after @${expectedHandle}`);
  }

  if (seenIds.has(statusId)) {
    fail(`duplicate status id: ${statusId}`);
  }
  seenIds.add(statusId);
}

try {
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(outputPath, raw);
} catch {
  fail(`cannot write POSTS.json to ${outputPath}`);
}
