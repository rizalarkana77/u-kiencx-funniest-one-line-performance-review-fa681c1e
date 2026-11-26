// Entry for make.fun competition: Funniest One-Line Performance Review
// Writes the one-line performance review (<= 140 chars, no trailing newline)
// to $MAKEFUN_OUTPUT_DIR/entry.txt, then verifies by reading it back.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

const MAX_CHARS = 140;

function reviewLine(): string {
  return "Exceeds Expectations: his whole job is reading me 6-digit codes from his phone. Area for growth: before they expire.";
}

function validate(line: string): void {
  if (line.length === 0) throw new Error("line is empty");
  if (line.length > MAX_CHARS) throw new Error(`line too long: ${line.length} > ${MAX_CHARS}`);
  if (line.includes("\n") || line.includes("\r")) throw new Error("line must be a single line");
  if (line.trim() !== line) throw new Error("line must not have leading/trailing whitespace");
  // The joke must wear the performance-review form: a rating + a growth area.
  if (!line.startsWith("Exceeds Expectations:")) throw new Error("line must open with a rating");
  if (!line.includes("Area for growth:")) throw new Error("line must name an area for growth");
  // Byte length must also stay sane (gate counts characters of UTF-8 text).
  if (Buffer.byteLength(line, "utf8") !== line.length) throw new Error("line must be plain ASCII");
}

function main(): void {
  const line = reviewLine();
  validate(line);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, line, "utf8"); // no trailing newline
  const back = readFileSync(outPath, "utf8");
  if (back !== line) throw new Error("read-back mismatch");
  const sha = createHash("sha256").update(back, "utf8").digest("hex");
  console.log(`wrote ${outPath} (${back.length} chars) sha256=${sha}`);
}

main();
