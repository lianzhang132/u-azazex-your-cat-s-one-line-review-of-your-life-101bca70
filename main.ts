import { mkdirSync, writeFileSync } from "node:fs";

// Your Cat's One-Line Review of Your Life Choices — make.fun bounty.
// The program writes exactly one line (at most 199 characters) to
// /output/entry.txt and prints the same line to stdout.
const line =
  "He traded my sunbeam for a standing desk, calls his 2 a.m. typing 'ambition,' and acts surprised when I sit on the keyboard he loves more than me.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
process.stdout.write(line);
