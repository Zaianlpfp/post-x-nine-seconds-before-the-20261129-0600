// Nine seconds before the deadline — make.fun video-on-X entry.
//
// The entry is the X post itself: a 13-second video about the final seconds
// before a make.fun contest closes (countdown 9 -> 0, entries landing on a
// live leaderboard, the board locking, then make.fun's referral end card
// carrying referral code vdteqqjz). The post's address lives in POST.json.
//
// All this program does is hand POST.json to the grader: it reads the file
// from the repository, checks it is a JSON object with a url string, and
// writes the exact same bytes to the output directory. No network, no wall
// clock, no files outside the repository — two runs write the same bytes.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath = join(botDir, "POST.json");
const targetPath = join(outputDir, "POST.json");

let raw: Buffer;
try {
  raw = readFileSync(sourcePath);
} catch (error) {
  console.error(`cannot read ${sourcePath}: ${(error as Error).message}`);
  process.exit(1);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw.toString("utf8"));
} catch (error) {
  console.error(`POST.json is not valid JSON: ${(error as Error).message}`);
  process.exit(1);
}

if (
  typeof parsed !== "object" ||
  parsed === null ||
  Array.isArray(parsed) ||
  typeof (parsed as { url?: unknown }).url !== "string"
) {
  console.error('POST.json must be an object with a "url" string');
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(targetPath, raw);
