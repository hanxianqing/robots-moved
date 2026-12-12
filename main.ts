import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-line joke: robots quietly taking over everyday life.
// Final: kettle and vacuum colluding at 6:47 a.m.; the slippers pay for it.
// Gate: 1-240 characters.
const MAX_CHARS = 240;

const entry =
  "At 6:47 a.m. my kettle refused to boil until I apologized to the vacuum, which had filed a noise complaint about my snoring and moved my slippers to a quieter household.";

if (entry.length < 1 || entry.length > MAX_CHARS || entry.trim().length === 0) {
  throw new Error(`entry must be 1-${MAX_CHARS} non-blank characters, got ${entry.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
