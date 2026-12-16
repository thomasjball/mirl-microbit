import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { assetSchema, normalizeUrl, validateAssets } from "../src/lib/assets.mjs";
import { parsePage, fetchPage } from "../scripts/discovery.mjs";

const example = JSON.parse(await readFile(new URL("../src/data/assets/garden-tools.json", import.meta.url), "utf8"));
const subjects = new Set(["agriculture-food-science"]);

test("records require evidence for known facts and a review date for approval", () => {
  const asset = structuredClone(example);
  asset.programs.makecode = { status: "yes" };
  delete asset.review.checkedAt;
  const result = assetSchema.safeParse(asset);
  assert.equal(result.success, false);
  assert.deepEqual(result.error.issues.map((issue) => issue.path.join(".")), [
    "review.checkedAt",
    "programs.makecode.source",
  ]);
  asset.programs.makecode = { status: "unknown" };
  asset.review.status = "draft";
  assert.equal(assetSchema.safeParse(asset).success, true);
});

test("validation catches unknown subjects and duplicate normalized URLs", () => {
  const duplicate = structuredClone(example);
  duplicate.url = `${example.url}?utm_source=test#details`;
  duplicate.subjects = ["not-a-subject"];
  const errors = validateAssets([{ filename: "first", data: example }, { filename: "second", data: duplicate }], subjects);
  assert.ok(errors.some((error) => error.includes("unknown subject")));
  assert.ok(errors.some((error) => error.includes("duplicate URL")));
  assert.notEqual(normalizeUrl("https://example.com/watch?v=one"), normalizeUrl("https://example.com/watch?v=two"));
});

test("validation reports invalid and non-HTTP URLs rather than throwing", () => {
  for (const url of ["not a url", "file:///etc/passwd", "https://user:password@example.com/"]) {
    const asset = { ...example, url };
    assert.equal(assetSchema.safeParse(asset).success, false);
    assert.ok(validateAssets([{ filename: "bad", data: asset }], subjects).length);
  }
});

test("discovery extracts an unapproved draft and usable links without inventing facts", () => {
  const result = parsePage(
    `<title>Example</title><meta name="description" content="A lesson"><meta property="og:image" content="/image.png">
    <a href="/project#top">Project</a><a href="/project#details">Duplicate</a>
    <a href="mailto:test@example.com">Email</a><a href="#section">Section</a>`,
    "https://example.com/",
    "agriculture-food-science",
  );
  assert.equal(result.draft.title, "Example");
  assert.equal(result.draft.review.status, "draft");
  assert.equal(result.draft.instructions.status, "unknown");
  assert.equal(result.candidateImage, "https://example.com/image.png");
  assert.equal(result.draft.image, undefined);
  assert.deepEqual(result.candidateLinks, [{ url: "https://example.com/project", label: "Project" }]);
  assert.equal(assetSchema.safeParse(result.draft).success, true);
});

test("discovery rejects non-HTTP URLs before fetching", async () => {
  await assert.rejects(fetchPage("file:///etc/passwd"), /HTTP/);
});
