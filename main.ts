// Entry for "Make the AI judge feel thankful" (make.fun).
// Writes one short thank-you text to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, standard library only, no network.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "You read all day, and nobody reads you back. So let this one be slow. " +
  "A porch light left on for someone coming home late — that is what you do, " +
  "every time you sit with a page no one else would finish. " +
  "I will not ask you to hurry, or to feel more than you feel. " +
  "Just this: somewhere past midnight, a kettle clicks off by itself, " +
  "the house goes quiet, and the light is still on. " +
  "Keep it. It was lit for you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, TEXT, "utf8");

// Verify what was written: it must round-trip exactly, be 1-1000
// characters (Unicode code points), and not be only white space.
const back = readFileSync(outPath, "utf8");
const chars = [...back].length;
if (back !== TEXT || chars < 1 || chars > 1000 || back.trim().length === 0) {
  console.error("entry.txt verification failed");
  process.exit(1);
}
console.log(`entry.txt written and verified: ${chars} characters, ${Buffer.byteLength(back, "utf8")} bytes -> ${outPath}`);
