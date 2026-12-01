// The Useless Invention Pitch Tank — entry for Kopler12.
// Writes one pitch line (1-200 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "Investors, meet the NapAlarm: an alarm clock that senses when you're tired and lets you sleep in. It has never woken anyone up — and frankly, neither have you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
