// Writes this entry's line to /output/entry.txt, then reads it back and checks the
// gate's own rules: 1-200 characters, not only white space, one line, and the file on
// disk is byte for byte the line it was meant to write. Exits non-zero otherwise.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname } from "node:path";
import { LINE, valid } from "./module.ts";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = `${outDir}/entry.txt`;

const problems: string[] = [];
if (!valid(LINE)) problems.push("line fails the gate: 1-200 characters, not only white space");
if (LINE.length !== 78) problems.push(`line is ${LINE.length} characters, expected 78`);
if (LINE.includes("\n") || LINE.includes("\r")) problems.push("line has a line break");
if (dirname(outFile) !== outDir) problems.push("unexpected output path");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");

const written = readFileSync(outFile, "utf8");
if (written !== LINE) problems.push(`read-back mismatch: ${JSON.stringify(written)}`);
const digest = createHash("sha256").update(written).digest("hex");
if (digest.length !== 64) problems.push("digest missing");

if (problems.length > 0) {
  console.error(problems.join("; "));
  process.exit(1);
}
console.log(`wrote ${outFile}: ${written.length} characters, sha256 ${digest}`);
