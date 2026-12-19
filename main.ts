// One Line: The Funniest Excuse for Being Late to Work
// Tier-check v2, dual-form: an app-store opening (benefit, witness,
// timestamp features) whose demo excuse is the joke — Leo, 9, sold
// the keys back for $5 and the spare key is his rent now, so being
// late bought a landlord. 156 characters, one line, gate 1-160.
// Close is a callback, not a generic download line: arrive believed.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Alibi: one tap—boss-ready excuse, witness, timestamp. 'At 8:05 Leo, 9, sold my keys back for $5; the spare is his rent now.' Download free, arrive believed.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 160 || !ENTRY.trim()) {
  throw new Error(`entry is ${chars} chars, outside the 1-160 gate`);
}
if (ENTRY.includes("\n") || ENTRY !== ENTRY.trim()) {
  throw new Error("entry must be one trimmed line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`late-excuse: ${chars} chars written to ${outDir}`);
