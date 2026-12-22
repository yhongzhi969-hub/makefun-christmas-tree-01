// One Line: The Christmas Tree's Complaint on Christmas Morning
// A tiny Node program that writes one original funny English one-line
// complaint, in the voice of a Christmas tree waking up on Christmas
// morning, to entry.txt inside MAKEFUN_OUTPUT_DIR (default /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Keep it under 160 characters: one breath, one grievance, one punchline.
const entry: string =
  "I got chopped down, stuffed in a bucket, and wired with lights — and now I have to sparkle for your in-laws before coffee?";

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
