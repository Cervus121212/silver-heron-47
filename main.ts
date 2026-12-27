// Boost-x daily quotes entrypoint.
// Reads POSTS.json (the four quote-post URLs), validates them, and copies
// the manifest into MAKEFUN_OUTPUT_DIR for the grader.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "POSTS.json"), "utf8");
const data = JSON.parse(raw) as { posts: string[] };

if (!Array.isArray(data.posts) || data.posts.length === 0 || data.posts.length > 4) {
  throw new Error("POSTS.json must list 1-4 posts");
}
for (const url of data.posts) {
  if (!/^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/.test(url)) {
    throw new Error(`invalid post URL: ${url}`);
  }
}
if (new Set(data.posts).size !== data.posts.length) {
  throw new Error("POSTS.json contains duplicate posts");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(here, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), JSON.stringify({ posts: data.posts }, null, 2) + "\n");
console.log(`wrote ${data.posts.length} posts to ${outDir}`);
