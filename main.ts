import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Cat Hotel Review: One Line, No Mercy — deterministic, no network, no clock, no random.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const line = "★☆☆☆☆ Food: brown rocks. Lap-bed: stands up. Staff: bald, eats my chicken. Service: glacial. Renewed for nine lives.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
