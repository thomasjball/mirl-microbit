import { z } from "zod";

const httpUrl = z.url().refine((value) => {
  if (!URL.canParse(value)) return false;
  const url = new URL(value);
  return ["http:", "https:"].includes(url.protocol) && !url.username && !url.password;
}, "Must be an HTTP(S) URL without credentials");

const fact = z.object({
  status: z.enum(["yes", "no", "unknown"]),
  note: z.string().optional(),
  source: httpUrl.optional(),
}).strict().refine((value) => value.status === "unknown" || value.source, {
  message: "Known facts need a source URL",
  path: ["source"],
});

export const assetSchema = z.object({
  title: z.string().min(1),
  url: httpUrl,
  description: z.string().min(1),
  subjects: z.array(z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)).min(1),
  type: z.enum(["lesson", "curriculum", "project", "kit", "video", "news", "other"]),
  review: z.object({
    status: z.enum(["draft", "approved"]),
    checkedAt: z.iso.date().optional(),
  }).strict().refine((value) => value.status !== "approved" || value.checkedAt, {
    message: "Approved assets need a review date",
    path: ["checkedAt"],
  }),
  programs: z.object({ makecode: fact, micropython: fact }).strict(),
  requiresV2: fact,
  accessories: z.object({ required: fact, included: fact, available: fact }).strict(),
  instructions: fact,
  video: fact,
  image: z.object({
    url: httpUrl,
    alt: z.string().min(1),
    credit: z.string().min(1),
    source: httpUrl,
  }).strict().optional(),
}).strict();

export function normalizeUrl(value) {
  const url = new URL(value);
  url.hash = "";
  for (const key of [...url.searchParams.keys()]) {
    if (/^utm_/i.test(key) || key === "fbclid" || key === "gclid") {
      url.searchParams.delete(key);
    }
  }
  url.searchParams.sort();
  if (url.pathname !== "/") url.pathname = url.pathname.replace(/\/+$/, "");
  return url.href;
}

export function validateAssets(entries, subjects) {
  const errors = [];
  const urls = new Map();
  for (const { filename, data } of entries) {
    const result = assetSchema.safeParse(data);
    if (!result.success) {
      for (const issue of result.error.issues) {
        errors.push(`${filename}: ${issue.path.join(".") || "record"}: ${issue.message}`);
      }
      continue;
    }
    for (const subject of result.data.subjects) {
      if (!subjects.has(subject)) errors.push(`${filename}: unknown subject "${subject}"`);
    }
    const key = normalizeUrl(result.data.url);
    if (urls.has(key)) errors.push(`${filename}: duplicate URL (also in ${urls.get(key)})`);
    else urls.set(key, filename);
  }
  return errors;
}
