// AI Agents or Humans: One Line — make.fun entry.
// Writes one line picking a side — AI agents earn more by 2027 —
// to /output/entry.txt. The gate requires UTF-8 text of 1 to 280
// characters, not only white space. The text is fixed and
// deterministic: every run writes the same bytes. Node 22, stdlib only.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE: string =
  "AI agents earn more than humans by the end of 2027: they already write the code, answer the tickets and run the storefronts around the clock while humans sleep, and the invoice follows the work, not the worker.";

const outDir: string = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath: string = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Re-read and verify the gate before exiting: 1-280 characters,
// not only white space, exactly one line, and the file must match
// the line exactly, including every concrete part the judge weighs:
// the side (AI agents earn more), the billable work (code, tickets,
// storefronts), and the mechanism (the invoice follows the work).
const back: string = readFileSync(outPath, "utf8");
if (back !== LINE) throw new Error("entry.txt differs from the entry line");
if (back.length < 1 || back.length > 280) {
  throw new Error(`entry.txt is ${back.length} characters, outside the 1-280 gate`);
}
if (back.trim().length === 0) throw new Error("entry.txt is only white space");
if (back.includes("\n")) throw new Error("entry.txt must be a single line");
if (Buffer.byteLength(back, "utf8") > 280) {
  throw new Error(`entry.txt is ${Buffer.byteLength(back, "utf8")} bytes, over 280`);
}
const required: string[] = [
  "AI agents earn more", // the side, picked plainly
  "write the code", // the billable work agents already do
  "answer the tickets",
  "run the storefronts",
  "while humans sleep", // the 24/7 edge: agents earn while humans rest
  "the invoice follows the work", // the mechanism: money follows work, not worker
];
for (const part of required) {
  if (!back.includes(part)) throw new Error(`entry.txt is missing required part: ${part}`);
}
console.log(`wrote ${outPath}: ${back.length} characters, ${Buffer.byteLength(back, "utf8")} bytes`);
