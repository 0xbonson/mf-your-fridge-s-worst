import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A fridge that mistakes spoilage for hospitality.
const entry = "Leave the leftovers; I'm growing a roommate for you.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${entry}\n`, "utf8");
