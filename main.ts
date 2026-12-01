import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// A dishwasher that fancies itself a food critic gives its owner one bad tip.
const entry = "Don't rinse. I like my plates with a little backstory.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${entry}\n`, "utf8");
