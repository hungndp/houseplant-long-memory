import { mkdirSync, writeFileSync } from "node:fs";

// One line from a neglected houseplant: polite surface, and the twist
// costs the owner socially — the mother-in-law has taken over watering
// and is broadcasting it to the family group chat.
const SETUP =
  "No rush — after 23 days without water, my leaves droop so theatrically";
const TWIST =
  "your mother-in-law now waters me herself and tells the family group chat she's 'saving your marriage.'";
const NOTE = `${SETUP} ${TWIST}`;

// Fail loudly rather than shipping an entry the gate would refuse.
if ([...NOTE].length < 1 || [...NOTE].length > 200) {
  throw new Error(`note is ${[...NOTE].length} chars, outside the 1-200 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, NOTE, "utf8");
