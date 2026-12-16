import { readdir, readFile } from "node:fs/promises";
import { validateAssets } from "../src/lib/assets.mjs";

const assetsDir = new URL("../src/data/assets/", import.meta.url);
const subjectsDir = new URL("../src/content/docs/subjects/", import.meta.url);
const subjects = new Set(
  (await readdir(subjectsDir))
    .filter((name) => /\.(md|mdx)$/.test(name) && !/^index\./.test(name))
    .map((name) => name.replace(/\.(md|mdx)$/, "")),
);
const entries = [];
let failures = 0;
for (const filename of (await readdir(assetsDir)).filter((name) => name.endsWith(".json")).sort()) {
  try {
    entries.push({ filename, data: JSON.parse(await readFile(new URL(filename, assetsDir), "utf8")) });
  } catch (error) {
    console.error(`${filename}: ${error.message}`);
    failures++;
  }
}
const errors = validateAssets(entries, subjects);
for (const error of errors) console.error(error);
if (failures || errors.length) process.exitCode = 1;
else console.log(`Validated ${entries.length} asset(s).`);
