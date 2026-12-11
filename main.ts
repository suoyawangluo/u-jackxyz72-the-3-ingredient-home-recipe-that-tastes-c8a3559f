import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Chicken thighs, lemons, olives: sear skin-down 12 min untouched in their own fat, flip once, char the lemon halves — crisp skin, briny pan sauce, bistro plate.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
