// One Egg, One Seriously Upgraded Breakfast
// Writes the single plain-text entry line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Fry one egg in foaming miso butter, spooning it over the yolk until the edges lace and the center stays jammy: salty, nutty, deeply savory in two minutes.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
