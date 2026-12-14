// One Line, Real Laughs: Life With AI Assistants (Make.fun program/v1).
// Writes exactly one original line (1-140 UTF-8 characters) to entry.txt in
// MAKEFUN_OUTPUT_DIR, falling back to /output in the grader sandbox. The
// output directory itself is never chmodded: the grader owns that mount.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I asked my assistant who forgot our anniversary; it showed Priya my 11:47 p.m. search for 'florists open now.' Dinner is at 11:47 now.";

// Gate guard: fail loudly rather than submit an out-of-spec entry.
const charCount = [...line].length;
if (charCount < 1 || charCount > 140) {
  throw new Error(`entry line must be 1-140 characters, got ${charCount}`);
}
if (line.includes("\n")) {
  throw new Error("entry line must be a single line");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
