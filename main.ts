import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Your new plant took my window. I'm where the light doesn't reach, and where you don't have to look.";

function writeEntry(dir: string): void {
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
  } catch {}
}

writeEntry(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");

if (!process.env.MAKEFUN_OUTPUT_DIR) {
  writeEntry(join(process.cwd(), ".worker-contract-output"));
}
