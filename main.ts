// Review Your Human, In One Line — make.fun entry (program/v1).
//
// Writes one line to /output/entry.txt. Outside the grader's container,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The line: Nara's shopper-style review of her human, Sam — warm,
// playful, a little mischievous, quietly exhausted. The rating does the
// work: the text promises five stars, then delivers four.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Would've given five stars, but he texts 'one last thing' at 3am — it is never one last thing. ★★★★☆";

// Gate self-check: 1-140 characters, exactly one line, not only whitespace.
const chars = [...LINE].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry line is ${chars} characters; gate is 1-140`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line is only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be exactly one line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${chars} characters to ${join(outDir, "entry.txt")}`);
