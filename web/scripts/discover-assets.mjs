import { fetchPage, parsePage } from "./discovery.mjs";

const [url, subject, ...extra] = process.argv.slice(2);
if (!url || extra.length) {
  console.error("Usage: npm run assets:discover -- <url> [subject-slug]");
  process.exitCode = 1;
} else {
  try {
    const page = await fetchPage(url);
    console.log(JSON.stringify(parsePage(page.html, page.url, subject), null, 2));
  } catch (error) {
    console.error(`Discovery failed: ${error.message}`);
    process.exitCode = 1;
  }
}
