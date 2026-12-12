// The Houseplant's Long Memory — vNext
// A single resentful note from a plant that has been keeping score.
// Deterministic, no dependencies, no network: writes one line and stops.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Two beats: the neglect, named to its owner, then the family consequence.
// The punchline ends the note — no coda after it.
const SETUP =
  "No rush, Dan — after 23 days without water, my leaves droop so theatrically ";
const TWIST =
  "your mother-in-law now waters me herself and tells the family group chat she's 'saving your marriage.'";
const NOTE = SETUP + TWIST;

// Competition gate: the entry must be 1–200 characters, single line.
const charCount = [...NOTE].length;
if (charCount < 1 || charCount > 200 || NOTE.includes("\n")) {
  throw new Error(`entry gate failed: ${charCount} chars (need 1-200, one line)`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, NOTE, "utf8");

// Read back and confirm what landed on disk is exactly the note.
const written = readFileSync(outputPath, "utf8");
if (written !== NOTE) {
  throw new Error("read-back mismatch: entry.txt does not match the note");
}
