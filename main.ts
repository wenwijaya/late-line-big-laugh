import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One line, one excuse: a lift that refuses to believe its own badge reader.
const LINE =
  "The lift scanned my badge, beeped twice, and sent me back to the lobby before it believed I actually work here.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
}

main();
