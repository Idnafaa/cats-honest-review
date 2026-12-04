// One Line Only: Your Cat's Honest Review of You — writes one review line to /output/entry.txt.
// The gate accepts one line of at most 120 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: a two-star review in a cat's own priorities. Revised — the doors
// now stay shut "for no reason" (the cat has never accepted one), and the
// laptop payoff is tightened to the single warm detail that earns the stars.
const LINE =
  "Two stars. Food service is slow, doors stay shut for no reason, but his warm laptop makes an excellent heated bed.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${LINE.length} chars`);
