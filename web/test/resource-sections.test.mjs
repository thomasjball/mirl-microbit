import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFile, readdir } from "node:fs/promises";
import * as cheerio from "cheerio";

test("agriculture cards are grouped by type without losing resources", async () => {
  execFileSync(process.execPath, ["./node_modules/astro/astro.js", "build"], { stdio: "pipe" });

  const dir = new URL("../src/data/assets/", import.meta.url);
  const assets = await Promise.all(
    (await readdir(dir)).filter((name) => name.endsWith(".json"))
      .map(async (name) => JSON.parse(await readFile(new URL(name, dir), "utf8"))),
  );
  const $ = cheerio.load(await readFile(new URL("../dist/subjects/agriculture-food-science/index.html", import.meta.url), "utf8"));
  const groups = {
    "lessons--projects": ["lesson", "curriculum", "project"],
    accessories: ["kit"],
    videos: ["video"],
    "news--other": ["news", "other"],
  };
  let total = 0;
  for (const [id, types] of Object.entries(groups)) {
    const heading = $(`h2#${id}`);
    assert.equal(heading.length, 1, `Missing ${id} heading`);
    const links = heading.parent().next().find(".resource-card h3 a")
      .map((_, element) => $(element).attr("href")).get().sort();
    const expected = assets
      .filter((asset) => asset.review.status === "approved" &&
        asset.subjects.includes("agriculture-food-science") && types.includes(asset.type))
      .map((asset) => asset.url).sort();
    assert.deepEqual(links, expected, `Unexpected cards in ${id}`);
    total += links.length;
  }
  assert.equal($(".resource-card").length, total);
  assert.equal(total, assets.filter((asset) =>
    asset.review.status === "approved" && asset.subjects.includes("agriculture-food-science"),
  ).length);
});
