// Deterministic one-line cat name and the reason behind it.
// No network, randomness, clock, or input is used; the line never changes.
// Only creates /output, then writes entry.txt as UTF-8.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "My cat is called Pajak — Indonesian for 'tax' — because every meal in this house somehow owes him a percentage, collected in chicken, fish, and whatever falls off my plate.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
