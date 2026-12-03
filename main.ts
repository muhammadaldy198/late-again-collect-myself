import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, under 160 characters, punchline last.

const line =
  "Sorry I'm late — the supermarket announced a lost child with my name at customer service, so I went to collect myself.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, { encoding: "utf8", mode: 0o644 });
