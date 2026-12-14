import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const line =
  "I'm at three percent because you kept checking the weather app without ever putting shoes on.";

const wordCount = line.split(/\s+/).filter((w) => w.length > 0).length;
if (line.length > 200) {
  throw new Error(`entry line exceeds 200 characters: ${line.length}`);
}
if (wordCount > 25) {
  throw new Error(`entry line exceeds 25 words: ${wordCount}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);
