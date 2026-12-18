// One Line: The Funniest Excuse for Being Late to Work
// Dual-form entry: an app-store opening whose demo excuse is the joke —
// the returned wallet was a decoy, and the second one bought silence.
// 153 characters; free campaign, no current entry, no reward at risk.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "ExcuseSmith writes boss-ready late excuses in 10 seconds: \"At 7:40 I returned Mr. Alvarez's wallet and took $20 to forget the second one.\" Download free.";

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
