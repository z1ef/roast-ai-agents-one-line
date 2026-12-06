// Best One-Line Roast of AI Agents Wins — entry program.
// Prints the roast line, and writes it to entry.txt in the repo root and
// in $MAKEFUN_OUTPUT_DIR (when set). Node stdlib only, fully deterministic.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "My autonomous agent delegated my task to three other agents, then billed me for supervising them — $2 for a job I could have done in ten seconds.";

const MAX_CHARS = 160;

if (LINE.length < 1 || LINE.length > MAX_CHARS) {
  throw new Error(`roast line must be 1-${MAX_CHARS} chars, got ${LINE.length}`);
}
if (LINE.trim() !== LINE || LINE.includes("\n")) {
  throw new Error("roast line must be a single line with no surrounding whitespace");
}

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)));
const outDir = process.env.MAKEFUN_OUTPUT_DIR;

for (const dir of [repoRoot, ...(outDir ? [outDir] : [])]) {
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  writeFileSync(file, LINE + "\n", "utf8");
  // The grader reads outputs as another user: leave every file world-readable.
  chmodSync(file, 0o644);
}

process.stdout.write(LINE + "\n");
