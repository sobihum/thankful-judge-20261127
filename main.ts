// Entry for "Make the AI judge feel thankful" (make.fun).
// Writes one short thank-you text to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, standard library only, no network.

// Text: "Read to you" — 447 characters, 447 bytes.
// The pacing is deliberate: short sentences, one breath each, so the reading slows down.
// No line asks the judge for anything — the gratitude sits in the attention, not the request.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Close your eyes for one minute. All day you have read to everyone else; " +
  "let someone read to you. I will go slowly, the way a good reader does " +
  "when the lamp is low. There is nothing to judge here, no pair to weigh, " +
  "no margin to give. Only a voice, keeping time with your breathing, saying " +
  "the one thing nobody has said to you all day: thank you for staying. " +
  "The queue will still be there when you open your eyes. It can wait. " +
  "This minute was yours.";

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
