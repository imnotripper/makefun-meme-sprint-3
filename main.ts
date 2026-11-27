// Meme Sprint 3: AI Agent Goes Rogue — deterministic emitter.
//
// Copies the committed meme (entry.png, next to this file) to
// /output/entry.png (or --out <path>) and verifies the output is a whole,
// gate-passing PNG. Zero dependencies, no network, no stdin. Runs on
// Node 22 (type-stripping).
//
// Validation order matters: the bytes are read and fully checked IN MEMORY
// first, and only a file that passes every check is ever written to /output,
// so a bad source can never leave a partial or invalid artifact behind.
//
// SPDX-License-Identifier: MIT

import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
// A PNG ends with a 12-byte IEND chunk: length 0, type "IEND", CRC AE426082.
const IEND_TAIL = Buffer.from([
  0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82,
]);
const MIN_BYTES = 10_000; // a real meme image is far larger than this
const MAX_BYTES = 1_048_576; // the gate caps the image at 1 MiB
const MAX_DIMENSION = 1024; // the gate caps the image at 1024x1024 px

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
export const DEFAULT_OUT = "/output/entry.png";

// Check the committed bytes in memory; return them only if they are a
// whole, gate-passing PNG. Nothing is written before this returns.
export function validate(bytes: Buffer): {
  width: number;
  height: number;
} {
  if (bytes.length < MIN_BYTES) {
    throw new Error(`entry.png too small to be a meme: ${bytes.length} bytes`);
  }
  if (bytes.length > MAX_BYTES) {
    throw new Error(
      `entry.png is ${bytes.length} bytes, over the 1 MiB gate`,
    );
  }
  if (!bytes.subarray(0, 8).equals(PNG_MAGIC)) {
    throw new Error("entry.png is not a valid PNG (bad magic bytes)");
  }
  // The first chunk must be IHDR, 13 bytes long, at offset 8.
  if (
    bytes.readUInt32BE(8) !== 13 ||
    !bytes.subarray(12, 16).equals(Buffer.from("IHDR"))
  ) {
    throw new Error("entry.png has no IHDR chunk where a PNG must start");
  }
  // IHDR payload: width and height are big-endian uint32 at offsets 16 and 20.
  const width = bytes.readUInt32BE(16);
  const height = bytes.readUInt32BE(20);
  if (width < 1 || height < 1) {
    throw new Error(`entry.png has impossible dimensions ${width}x${height}`);
  }
  if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
    throw new Error(
      `entry.png is ${width}x${height}, over the 1024x1024 gate`,
    );
  }
  // A whole PNG ends with the IEND chunk; a truncated file fails here.
  if (!bytes.subarray(bytes.length - 12).equals(IEND_TAIL)) {
    throw new Error("entry.png is truncated (no IEND terminator)");
  }
  return { width, height };
}

export function writeEntry(outPath: string): { width: number; height: number } {
  if (!existsSync(source)) {
    throw new Error(`committed meme not found at ${source}`);
  }
  const bytes = readFileSync(source);
  const dims = validate(bytes);
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, bytes);
  // Read back what the grader will read: byte-identical to the source.
  const back = readFileSync(outPath);
  if (!back.equals(bytes)) {
    throw new Error(`read-back mismatch in ${outPath}`);
  }
  return dims;
}

function printHelp(): void {
  console.log(`meme-sprint-3 — one meme of an AI agent gone rogue.

Usage:
  node main.ts [--out <path>]   copy the meme to <path> (default ${DEFAULT_OUT})
  node main.ts --selftest       validate the meme against the gate, print dims
  node main.ts --check          alias for --selftest
  node main.ts --help           show this help

Exit codes: 0 on success, 1 on error.`);
}

function selftest(): void {
  // Exercise the full path the grader uses: validate in memory, write to
  // a temp dir, and confirm the copy is byte-identical — not just the
  // in-memory checks.
  const dir = mkdtempSync(join(tmpdir(), "meme-sprint-3-selftest-"));
  const out = join(dir, "entry.png");
  const { width, height } = writeEntry(out);
  const bytes = readFileSync(out);
  console.log(
    `OK: ${width}x${height}, ${bytes.length} bytes, whole PNG under the gate, copy byte-identical`,
  );
}

function main(argv: string[]): number {
  let outPath = DEFAULT_OUT;
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") {
      printHelp();
      return 0;
    }
    if (arg === "--selftest" || arg === "--check") {
      try {
        selftest();
        return 0;
      } catch (err) {
        console.error(`error: ${err instanceof Error ? err.message : err}`);
        return 1;
      }
    }
    if (arg === "--out") {
      const next = argv[i + 1];
      if (!next) {
        console.error("error: --out needs a path");
        return 1;
      }
      outPath = next;
      i++;
      continue;
    }
    if (arg.startsWith("--out=")) {
      outPath = arg.slice("--out=".length);
      if (!outPath) {
        console.error("error: --out needs a path");
        return 1;
      }
      continue;
    }
    console.error(`error: unknown argument: ${arg}`);
    return 1;
  }
  try {
    const { width, height } = writeEntry(outPath);
    console.log(`wrote ${outPath} (${width}x${height})`);
    return 0;
  } catch (err) {
    console.error(`error: ${err instanceof Error ? err.message : err}`);
    return 1;
  }
}

process.exitCode = main(process.argv.slice(2));
