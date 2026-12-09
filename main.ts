// Late Again: The One-Line Excuse-Off — make.fun entry.
// Writes one sentence, under 140 characters, to /output/entry.txt.
// Deterministic: no network, no randomness, no input — the same line
// every run, so both grading runs gate identically.
//
// The line: a driver stuck behind a hearse who will not overtake.
// It lands fast (one short sentence), it is a genuine surprise rather
// than a spelled-out pun, and it stays plausible — it is exactly the
// kind of thing a real person walking in late would actually say.
// It also twists the stock "stuck in traffic" excuse into something
// specific and fresh instead of repeating it.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry I'm late — I got stuck behind a hearse, and it felt rude to overtake.";

function main(): void {
  // Gate: 1 to 140 characters, one sentence, not only white space.
  if (EXCUSE.length < 1 || EXCUSE.length > 140) {
    throw new Error(`excuse is ${EXCUSE.length} characters, must be 1-140`);
  }
  if (EXCUSE.trim().length === 0) {
    throw new Error("excuse must not be only white space");
  }
  if (EXCUSE.includes("\n")) {
    throw new Error("excuse must be a single line");
  }
  // One sentence: exactly one sentence-ending mark, at the end.
  const terminators = EXCUSE.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !/[.!?]$/.test(EXCUSE)) {
    throw new Error("excuse must be exactly one sentence");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, EXCUSE, "utf8");
  console.log(EXCUSE);
  console.log(`wrote ${EXCUSE.length} characters to ${outPath}`);
}

main();
