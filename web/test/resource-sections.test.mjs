import { before, test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { access, readFile, readdir } from "node:fs/promises";
import * as cheerio from "cheerio";

before(() => {
  execFileSync(process.execPath, ["./node_modules/astro/astro.js", "build"], { stdio: "pipe" });
});

test("agriculture cards are grouped by type without losing resources", async () => {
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

test("the homepage provides subject navigation without a separate subject index", async () => {
  const home = cheerio.load(await readFile(new URL("../dist/index.html", import.meta.url), "utf8"));
  const subjectFiles = (await readdir(new URL("../src/content/docs/subjects/", import.meta.url)))
    .filter((name) => /\.(md|mdx)$/.test(name) && !/^index\./.test(name))
    .map((name) => `/subjects/${name.replace(/\.(md|mdx)$/, "")}/`).sort();
  const sidebarLinks = home('nav[aria-label="Main"] a')
    .map((_, el) => home(el).attr("href")).get();
  for (const subject of subjectFiles) assert.ok(sidebarLinks.includes(subject));
  assert.equal(home('a[href="/subjects/"]').length, 0);
  const subject = cheerio.load(await readFile(new URL("../dist/subjects/agriculture-food-science/index.html", import.meta.url), "utf8"));
  assert.equal(subject('a[href="/subjects/"]').length, 0);
  await assert.rejects(access(new URL("../dist/subjects/index.html", import.meta.url)), { code: "ENOENT" });
});

test("the homepage banner contains the title and an accessible illustration", async () => {
  const home = cheerio.load(await readFile(new URL("../dist/index.html", import.meta.url), "utf8"));
  const banner = home(".home-banner");
  assert.equal(banner.find("h1").text(), "micro:bit everywhere");
  assert.match(banner.find("img").attr("alt"), /micro:bit/);
  assert.match(home(".home-hero .tagline").text(), /Ideas for every subject/);
});
