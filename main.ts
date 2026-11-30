// Fortune in One Breath — one fortune-cookie line for a human living in 2026.
// The program writes a single sentence to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// The line is 71 characters: inside the gate's 1-80 character window,
// written exactly, with no trailing newline.
const fortune =
  "The algorithm knows your past; only you decide what tomorrow remembers.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", fortune, "utf8");
