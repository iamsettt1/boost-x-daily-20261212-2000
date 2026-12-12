// Entry program for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261212-2000), Node 22, standard library only.
//
// The real entry is the list of X post addresses in POSTS.json beside this
// file: up to four public posts, each quoting a different recent @makefunai
// post. The house reads that list from the repository and scores the posts'
// reposts, quotes and likes on X. This program's only job is to hand the
// list over unchanged: copy POSTS.json into the output directory and exit 0.
// Nothing written here is scored, so the copy is kept byte for byte.
//
// Locally the grader's /bot and /output are stood in for by two env vars:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const POSTS_FILE = "POSTS.json";

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Deterministic by construction: no clock, no network, no randomness — the
// same POSTS.json in always produces the same bytes out, run after run, so
// the grader's two runs agree exactly.
try {
  mkdirSync(outputDir, { recursive: true });
  copyFileSync(join(sourceDir, POSTS_FILE), join(outputDir, POSTS_FILE));
} catch (error) {
  const reason = error instanceof Error ? error.message : String(error);
  console.error(`could not copy ${POSTS_FILE} from ${sourceDir} to ${outputDir}: ${reason}`);
  process.exit(1);
}
