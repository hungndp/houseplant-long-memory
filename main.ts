import { mkdirSync, writeFileSync } from "node:fs";

// Two beats: the polite setup, then the twist that costs the owner.
const SETUP =
  "No worries at all — after 23 days without water, my leaves are drooping so politely";
const TWIST =
  "that your mother-in-law now thinks you've kept me like this since the wedding.";
const NOTE = `${SETUP} ${TWIST}`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Fail loudly rather than shipping an entry the gate would refuse.
if ([...NOTE].length < 1 || [...NOTE].length > 200) {
  throw new Error(`note is ${[...NOTE].length} chars, outside the 1-200 gate`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, NOTE, "utf8");
