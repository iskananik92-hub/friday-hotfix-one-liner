// Friday 5 PM Hotfix: the sharpest one-line commit message.
// Writes exactly one line — the git commit message for a Friday 5 PM
// production hotfix — to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MESSAGE = "Hotfix: checkout restored before the weekend";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 100 characters,
// not only white space. Refuse to write anything that would fail it.
if (MESSAGE.length < 1 || MESSAGE.length > 100 || MESSAGE.trim().length === 0) {
  throw new Error(`commit message fails the 1-100 character gate (${MESSAGE.length} chars)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), MESSAGE + "\n", "utf8");
