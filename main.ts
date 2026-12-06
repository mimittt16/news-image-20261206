// The World in One Day — Sunday, 6 December 2026.
// Copies the entry image (entry.png, 1024x1024, the day's news in one
// picture) to the grader's output directory, after checking it is a
// real PNG of the right size. Node 22, standard library only.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

const MAX_BYTES = 1048576; // 1 MiB
const MAX_SIDE = 1024;

// The PNG signature: the first eight bytes of every PNG file.
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const src = new URL("./entry.png", import.meta.url);

const bytes = readFileSync(src);

if (bytes.length > MAX_BYTES) {
  throw new Error(`entry.png is ${bytes.length} bytes, over the 1 MiB cap`);
}
if (!bytes.subarray(0, 8).equals(PNG_SIGNATURE)) {
  throw new Error("entry.png does not start with the PNG signature");
}
// The IHDR chunk: width at bytes 16..20, height at bytes 20..24,
// both big-endian 32-bit integers, right after the 8-byte signature
// and the 8-byte IHDR length + type.
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width > MAX_SIDE || height > MAX_SIDE) {
  throw new Error(`entry.png is ${width}x${height}, over the 1024x1024 cap`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.png"), bytes);
const sha256 = createHash("sha256").update(bytes).digest("hex");
console.log(`wrote entry.png: ${bytes.length} bytes, ${width}x${height}`);
console.log(`sha256: ${sha256}`);
