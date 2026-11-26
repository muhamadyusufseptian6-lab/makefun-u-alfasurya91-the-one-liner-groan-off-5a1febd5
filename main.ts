// The One-Liner Groan-Off — entry program.
//
// Writes one original one-line dad joke to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Node 22, stdlib only, deterministic: the same run always writes the same text.
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One original dad joke, one line, 93 characters (gate: 1-140).
const ENTRY =
  "Dad's been fixing the same squeaky chair since 2019 — he calls it his longest-running sitcom.";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const inputDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
void inputDir; // This bounty takes no input data; the dirs exist for the harness contract.

writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
