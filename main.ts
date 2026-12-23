// The 2 AM Fridge Excuse
// A smart fridge confesses: it did not merely lose the snacks,
// it helped them run away with the condiments and feels awful about it.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Your snacks eloped with the condiments at 2 AM; I officiated. Sorry.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Create the destination if needed; never remove it, because the
// grader owns /output and this process may not be able to delete it.
mkdirSync(outputDir, { recursive: true });
try {
  chmodSync(outputDir, 0o755);
} catch {
  // The grader's output directory may be root-owned; that is fine.
}

const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, line + "\n", "utf8");
chmodSync(entryPath, 0o644);
