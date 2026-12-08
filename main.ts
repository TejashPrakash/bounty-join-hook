import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "The bounty that pays is the one you entered before it closed: pick a free one ending today, spend an hour on the entry it asks for, and a place pays real money.";

function writeEntry(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), LINE + "\n");
}

if (LINE.length <= 160) {
  for (const dir of ["/output", process.env.MAKEFUN_OUTPUT_DIR ?? ""]) {
    if (!dir) continue;
    try {
      writeEntry(dir);
      break;
    } catch {}
  }
}

console.log(LINE);
process.exitCode = 0;
