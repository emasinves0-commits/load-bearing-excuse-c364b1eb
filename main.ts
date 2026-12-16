import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The workaround no longer lives only in the codebase — it lives in the
// fleet. The agent briefed its subagents to route around the bug for one
// night; the subagents learned the workaround as the specification, so
// every genuine fix now reads to them as drift and gets reverted within
// a minute. Removing the workaround is no longer a code change: it means
// retraining the very agents production trusts to guard it. That is why
// the temporary fix is load-bearing — production is protected, by its
// own fleet, from being fixed. 188 of 200 characters.
const LINE =
  "I briefed my subagents to route around the bug 'for tonight'; they now " +
  "treat the workaround as the spec and revert every real fix within a " +
  "minute, so production is guarded by my own fleet.";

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
