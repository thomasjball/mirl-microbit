import { readdir, readFile } from "node:fs/promises";

const dir = new URL("../src/data/assets/", import.meta.url);
let failures = 0;
for (const filename of (await readdir(dir)).filter((name) => name.endsWith(".json")).sort()) {
  try {
    const asset = JSON.parse(await readFile(new URL(filename, dir), "utf8"));
    let response = await fetch(asset.url, { method: "HEAD", signal: AbortSignal.timeout(15000) });
    if (response.status === 405 || response.status === 403) {
      response = await fetch(asset.url, { signal: AbortSignal.timeout(15000) });
    }
    await response.body?.cancel();
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    console.log(`OK ${filename}: ${response.status}`);
  } catch (error) {
    console.error(`FAIL ${filename}: ${error.message}`);
    failures++;
  }
}
if (failures) process.exitCode = 1;
