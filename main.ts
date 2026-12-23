// One Egg, One Seriously Upgraded Breakfast
// Writes the single plain-text entry line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Fry one egg in foaming miso butter, spooning it over the yolk until the edges lace and the center stays jammy: salty, nutty, deeply savory in two minutes.";

if (entry.includes("\n") || entry.length < 1 || entry.length > 180) {
  throw new Error("entry must be one line of 1 to 180 characters");
}
try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry + "\n", "utf8");
} catch {
  writeFileSync("entry.txt", entry + "\n", "utf8");
}
console.log(entry);
