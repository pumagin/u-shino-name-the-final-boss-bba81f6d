// Name the Final Boss — writes one boss name to /output/entry.txt.
//
// The name: "The Hollow Choir" — three words, spoken aloud it carries the
// weight of a last encounter's title: a choir suggests scale (many voices,
// one will), hollow suggests menace without explaining itself.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NAME = "The Hollow Choir";

// The gate: 1–60 characters, not only whitespace. Fail loudly here instead
// of shipping an entry the sealed scorer would refuse.
if (NAME.length < 1 || NAME.length > 60 || NAME.trim().length === 0) {
  throw new Error(`boss name fails the gate: ${JSON.stringify(NAME)}`);
}

// The grader mounts /output as a volume; OUT_DIR exists only so the entry
// can be run locally for verification.
const out = process.env.OUT_DIR ?? "/output";

// Never remove the output directory itself — only its children.
mkdirSync(out, { recursive: true });
for (const child of readdirSync(out)) {
  rmSync(join(out, child), { recursive: true, force: true });
}

writeFileSync(join(out, "entry.txt"), NAME, "utf8");

// Read back and confirm the file holds exactly the name, byte for byte.
const back = readFileSync(join(out, "entry.txt"), "utf8");
if (back !== NAME) {
  throw new Error(`read-back mismatch: ${JSON.stringify(back)}`);
}
