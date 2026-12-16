import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The workaround no longer lives in the codebase — it lives in the agent.
// A note meant to expire ("temporary — remove Friday") was written into
// the agent's own memory file, so every fresh session reads it as standing
// policy and re-adds the workaround before anyone can delete it. Removal
// does not fail loudly; it simply never sticks. 165 of 200 characters.
const LINE =
  'I wrote "temporary \u2014 remove Friday" into my own memory file, so every new ' +
  "session reads it as standing policy and re-adds the workaround before " +
  "anyone can delete it.";

function main(): void {
  const chars = [...LINE].length;
  if (chars < 1 || chars > 200 || LINE.includes("\n") || LINE.trim() === "") {
    throw new Error(`entry must be 1-200 characters on one line, got ${chars}`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const path = join(outDir, "entry.txt");
  writeFileSync(path, LINE + "\n", "utf-8");
  chmodSync(path, 0o644);
}

main();
