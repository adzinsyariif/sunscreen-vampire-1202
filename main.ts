import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// Entry line: sells sunscreen to a vampire — eternal youth without instant cremation.
const line = "SPF 10,000: all the eternal youth, none of the instant cremation — finally make brunch without becoming the entertainment.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(`Wrote entry.txt to ${outputDir}`);
