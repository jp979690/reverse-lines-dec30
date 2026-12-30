// Reverse the lines of a file, byte for byte.
//
// Only LF (0x0A) ends a line; every other byte, CR included, belongs
// to its line and is written back exactly where it was. A trailing LF
// ends the last line and leaves no empty line after it; a last line
// without an LF still gets one in the answer. An empty file gives an
// empty answer, which is still written. Working on raw bytes keeps
// every character, BOM and control byte untouched.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LF = 0x0a;

export function reverseLines(data: Buffer): Buffer {
  if (data.length === 0) return Buffer.alloc(0);
  const lines: Buffer[] = [];
  let start = 0;
  for (let i = 0; i < data.length; i++) {
    if (data[i] === LF) {
      lines.push(data.subarray(start, i));
      start = i + 1;
    }
  }
  if (start < data.length) lines.push(data.subarray(start));
  lines.reverse();
  const parts: Buffer[] = [];
  for (const line of lines) {
    parts.push(line, Buffer.from([LF]));
  }
  return Buffer.concat(parts);
}

function main(): void {
  const inDir = process.env.MAKEFUN_INPUT_DIR ?? "/input";
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const name = readdirSync(inDir).sort().find((n) => n.endsWith(".in"));
  if (!name) throw new Error("no .in file in " + inDir);
  const data = readFileSync(join(inDir, name));
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, name.slice(0, -3) + ".out"), reverseLines(data));
}

main();

// Revision 2026-12-30: re-ran on all sixteen kit examples, byte-identical.
