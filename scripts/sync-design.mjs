#!/usr/bin/env node
/**
 * Copies the parts this site uses out of the Swarnil Design System into one
 * file, app/system.css. Run it again to take a newer version:
 *
 *   node scripts/sync-design.mjs ../path/to/design-system-checkout
 *
 * app/system.css is a copy: never edit it by hand. What is NAC's own is in
 * app/nac.css, outside any @layer, so it wins over the system.
 */
import fs from "node:fs";
import path from "node:path";

const from = process.argv[2];
if (!from) {
  console.error("Say where the design system is: node scripts/sync-design.mjs <folder>");
  process.exit(1);
}

/** The parts in use. Add a name here when a page starts using a new one. */
const PARTS = [
  "bar", "btn", "choice", "code", "cta", "empty", "field", "fold", "foot", "form", "hero", "icon",
  "link", "lost", "mark", "meter", "note", "prose", "row", "share", "stat", "steps", "table", "tag",
];

const read = (...p) => fs.readFileSync(path.join(from, ...p), "utf8").trimEnd();
const { version, date } = JSON.parse(read("dist", "version.json"));

const css = [
  `/* Copied from the Swarnil Design System ${version} (${date}), https://design.imswarnil.com
   Copyright (c) 2026 Swarnil Singhai. Used here by its owner; it keeps its own licence and is not
   covered by this repository's MIT licence. Do not edit: run scripts/sync-design.mjs instead.
   Parts: ${PARTS.join(", ")}. */`,
  read("dist", "tokens.css"),
  read("src", "base.css"),
  read("src", "layout.css"),
  ...PARTS.map((p) => `/* ---- ${p} */\n${read("src", "components", `${p}.css`)}`),
].join("\n\n");

fs.writeFileSync(new URL("../app/system.css", import.meta.url), css + "\n");
console.log(`app/system.css: ${version}, ${PARTS.length} parts, ${css.length} characters`);
