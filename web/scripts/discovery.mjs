import * as cheerio from "cheerio";

export function parsePage(html, pageUrl, subject) {
  const $ = cheerio.load(html);
  const meta = (selector) => $(selector).first().attr("content")?.trim();
  const title = meta('meta[property="og:title"]') || $("title").first().text().trim();
  const description = meta('meta[name="description"]') || meta('meta[property="og:description"]') || "";
  const unknown = () => ({ status: "unknown" });
  const candidates = new Map();
  const image = meta('meta[property="og:image"]');
  let candidateImage;
  if (image) {
    try {
      const url = new URL(image, pageUrl);
      if (["http:", "https:"].includes(url.protocol) && !url.username && !url.password) {
        candidateImage = url.href;
      }
    } catch {
      // The page advertised an invalid image URL.
    }
  }
  $("main a[href], article a[href], a[href]").each((_, element) => {
    let url;
    try {
      url = new URL($(element).attr("href"), pageUrl);
    } catch {
      return;
    }
    if (!["http:", "https:"].includes(url.protocol) || url.username || url.password) return;
    url.hash = "";
    if (url.href === pageUrl) return;
    const label = $(element).text().replace(/\s+/g, " ").trim();
    if (label && !candidates.has(url.href)) candidates.set(url.href, { url: url.href, label });
  });
  return {
    draft: {
      title: title || "",
      url: pageUrl,
      description,
      subjects: subject ? [subject] : [],
      type: "other",
      review: { status: "draft" },
      programs: { makecode: unknown(), micropython: unknown() },
      requiresV2: unknown(),
      accessories: { required: unknown(), included: unknown(), available: unknown() },
      instructions: unknown(),
      video: unknown(),
    },
    candidateImage,
    candidateLinks: [...candidates.values()].slice(0, 100),
  };
}

export async function fetchPage(url) {
  const parsed = new URL(url);
  if (!["http:", "https:"].includes(parsed.protocol) || parsed.username || parsed.password) {
    throw new Error("URL must use HTTP(S) without credentials");
  }
  const response = await fetch(parsed, {
    headers: { "user-agent": "microbit-curriculum-resource-review/1.0" },
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status} for ${url}`);
  const finalUrl = new URL(response.url);
  if (!["http:", "https:"].includes(finalUrl.protocol) || finalUrl.username || finalUrl.password) {
    throw new Error("Redirected to an invalid URL");
  }
  if (!response.headers.get("content-type")?.toLowerCase().includes("text/html")) {
    throw new Error(`Expected HTML from ${url}`);
  }
  return { html: await response.text(), url: finalUrl.href };
}
