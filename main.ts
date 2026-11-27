// makefun-x-reposts-02 entry: the posts ARE the entry.
//
// This program copies POSTS.json — the list of Kak's own X posts, each one
// quoting or replying directly to a different @makefunai pool post — from the
// repository root to /output/POSTS.json, where the house reads it. That is
// all the program has to do. Nothing it writes about the posts is scored:
// the house reads each post's reposts, quotes and likes from X itself,
// through FxTwitter's public read, and the score is 2 points per repost,
// 2 per quote and 1 per like, summed over all the posts.
//
// Run locally:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const POSTS_FILE = 'POSTS.json';

// Read the list first so a malformed POSTS.json fails loudly here,
// instead of shipping a broken list to the gate.
const postsPath = join(BOT_DIR, POSTS_FILE);
const parsed: unknown = JSON.parse(readFileSync(postsPath, 'utf8'));
if (typeof parsed !== 'object' || parsed === null || !Array.isArray((parsed as { posts?: unknown }).posts)) {
  console.error(`${POSTS_FILE} must hold an object with a "posts" list.`);
  process.exit(1);
}
const count = (parsed as { posts: unknown[] }).posts.length;
if (count > 15) {
  console.error(`${POSTS_FILE} names ${count} posts; the bounty allows at most 15.`);
  process.exit(1);
}
console.log(`Copying ${POSTS_FILE} with ${count} post(s) to ${OUTPUT_DIR}.`);

mkdirSync(OUTPUT_DIR, { recursive: true });

try {
  copyFileSync(postsPath, join(OUTPUT_DIR, POSTS_FILE));
} catch (err) {
  console.error(`Could not copy ${POSTS_FILE} from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
