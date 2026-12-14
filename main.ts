import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const holiday =
  "Lonely Sock Amnesty Day: wear your two most mismatched socks on purpose, name them a pair, and pardon the drawer until spring.";

if (holiday.length < 1 || holiday.length > 140) {
  throw new Error(`Entry must be 1-140 characters, got ${holiday.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), holiday + "\n", "utf8");

console.log(holiday);
console.log(`Characters: ${holiday.length}/140`);
