// One-Line Memecoin Pitch — entry program.
//
// Writes one invented memecoin name plus one straight-faced funny sentence
// to /output/entry.txt. Stdlib only, no network, no environment secrets,
// fully deterministic: the same text is written on every run.
//
// The line (140 chars, pure ASCII):
//   FinePrintCoin: the coin nobody read and everybody accepted, now the
//   proud owner of your house, your car, and every signature you never read.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "FinePrintCoin: the coin nobody read and everybody accepted, now the " +
  "proud owner of your house, your car, and every signature you never read.";

// Validation guard: the gate is UTF-8, 1-160 chars, not only whitespace.
// Fail loudly instead of writing an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`entry length ${ENTRY.length} outside the 1-160 gate`);
}
if (!/^[\x20-\x7e]+$/.test(ENTRY)) {
  throw new Error("entry must be printable ASCII only");
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
