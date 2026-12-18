// Cat's Out-of-Office — the cat has taken over the office.
// A single 96-character line is the whole entry.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "Out of office. Since Tuesday the dog reports to me, your fern is fired, and rent is due in tuna.";

// Write the entry to the grader output directory (created if needed).
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });

const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, ENTRY_LINE + "\n", "utf8");
