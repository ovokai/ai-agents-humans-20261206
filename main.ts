// AI Agents or Humans: One Line — Who Earns More by 2027?
// A zero-dependency Node program that writes the entry line to entry.txt.
//
// Step 1 — Pick a side and state the sharpest reason for it.
//   The line backs AI agents, and its mechanism is scale: an agent works
//   every hour of the year and can be copied a thousand times over, while a
//   human hire still moves at the speed of an HR calendar.
// Step 2 — Check the line against the gate before writing anything:
//   one line only, 1 to 280 characters, not only white space.
// Step 3 — Resolve the output directory: the grader's MAKEFUN_OUTPUT_DIR
//   when set, otherwise a local ./output folder next to this program.

import { mkdirSync, readdirSync, rmSync, writeFileSync, chmodSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "AI agents will out-earn humans by 2027: one agent works 8,760 hours a year, never sleeps, never quits, and can be cloned a thousand times in the time HR takes to schedule a single interview.";

// Step 2 — validate the line against the competition gate.
const chars = [...LINE].length;
if (LINE.trim().length === 0 || chars > 280 || LINE.includes("\n")) {
  console.error(`Step 2 — line rejected: ${chars} characters, must be 1-280 on one line.`);
  process.exit(1);
}
console.log(`Step 2 — line valid: ${chars} characters, one line, side taken: AI agents.`);

// Step 3 — resolve the output directory.
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");
console.log(`Step 3 — output directory: ${outDir}`);

// Step 4 — Prepare the output directory safely for the sandbox: create it
//   if missing, and clear only its CONTENTS — never delete or chmod the
//   directory itself, because the grader mounts it read-write.
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
console.log("Step 4 — output directory ready, old contents cleared.");

// Step 5 — Write the entry and make the file world-readable (0644), so the
//   grader can read it no matter which user the sandbox runs as.
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, LINE + "\n", "utf8");
chmodSync(outFile, 0o644);
console.log(`Step 5 — wrote ${outFile}.`);

// Step 6 — Verify by reading the file back and printing the entry.
const back = readFileSync(outFile, "utf8").trimEnd();
if (back !== LINE) {
  console.error("Step 6 — verification failed: file does not match the line.");
  process.exit(1);
}
console.log("Step 6 — verified: file matches the line exactly.");
console.log("");
console.log(LINE);
