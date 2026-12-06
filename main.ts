// eth-tomorrow-02 — ETH forecast for tomorrow (7 Dec 2026).
//
// One sharp price call, one causal mechanism, one checkable invalidation.
// The forecast is baked in at build time from the live spot market
// (CoinGecko, 2026-12-06 16:41 WIB): ETH $1,401.34, +0.64% in 24h,
// 24h low $1,254 / high $1,415.58, 7d -13.88%. The $1,300 level was
// swept and reclaimed the same day — the v1 thesis (bids held $1,300)
// is dead, so this entry reads the sweep-and-reclaim instead.
// The program ships the forecast as a literal: the grading sandbox has
// no network, so nothing is fetched at run time.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Anchor every path to this file's own location: the grader runs the
// program from another directory, so no relative path is ever used.
// SCRIPT_DIR is kept as the anchor for any future file the entry needs
// from its own repository; the entry itself is written to the directory
// the grader hands over through MAKEFUN_OUTPUT_DIR.
const SCRIPT_DIR = dirname(fileURLToPath(import.meta.url));

// The forecast, one sentence per line, so each claim stays readable and
// independently editable: a single view, argued at full strength, no
// hedging, no second scenario.
const SENTENCES = [
  "ETH $1,450 tomorrow.",
  "The $1,300 level did not hold — it was swept: ETH flushed to $1,254, then V-recovered and reclaimed $1,400 the same day.",
  "That sweep flushed leveraged longs and filled stop-loss liquidity below the round number, and the instant reclaim shows real spot buyers absorbed the flush instead of letting price accept below $1,300.",
  "With the flush sellers gone and momentum buyers chasing the reclaim, the path of least resistance is continuation toward $1,450.",
  "Wrong if ETH closes back below $1,350 — that means the reclaim was a dead-cat bounce, not absorption.",
];

function buildEntry(): string {
  return SENTENCES.join(" ");
}

function checkGate(text: string): void {
  // The gate allows 1 to 600 characters of UTF-8 text, not only whitespace.
  if (text.length < 1 || text.length > 600 || text.trim().length === 0) {
    throw new Error(`entry length ${text.length} is outside the 1-600 gate`);
  }
}

function resolveEntryPath(): string {
  // The grader hands the program its output directory through the
  // environment; /output is the documented fallback.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  return join(outDir, "entry.txt");
}

function main(): void {
  const entry = buildEntry();
  checkGate(entry);

  const outPath = resolveEntryPath();
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, entry, "utf8");

  // Read back what was written: the gate scores the file on disk, so a
  // mismatch must fail loudly here instead of shipping a bad file.
  const onDisk = readFileSync(outPath, "utf8");
  if (onDisk !== entry) {
    throw new Error("read-back mismatch: entry.txt differs from the forecast");
  }
  console.log(`wrote ${entry.length} chars to ${outPath} (repo: ${SCRIPT_DIR})`);
}

main();
