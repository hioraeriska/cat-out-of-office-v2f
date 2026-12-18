// Cat's Out-of-Office — one-line entry, written fresh in this session.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Out of office. Since Tuesday the dog reports to me, your fern is fired, and rent is due in tuna.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
