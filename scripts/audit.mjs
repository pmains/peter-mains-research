import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import { mkdir, writeFile } from "node:fs/promises";

const base = process.env.BASE_URL || "http://127.0.0.1:4321";
const pages = [
  "/",
  "/research/",
  "/poliscopic/",
  "/orationmail/",
  "/writing/",
  "/consulting/",
  "/web/",
  "/writing/making-a-slow-model-feel-instant/",
  "/writing/trusting-extracted-data/",
  "/writing/scheduled-ai-jobs-that-tell-the-truth/",
  "/writing/what-on-device-inference-costs/",
  "/writing/speculative-decoding-when-drafts-help/",
  "/writing/inkling-2-mini-on-four-phones/",
  "/writing/how-a-45-second-model-can-still-be-useful/",
  "/writing/the-5-am-newsletter-that-kept-timing-out/",
  "/writing/how-do-you-verify-a-newsletter-that-synthesizes-the-week/",
  "/writing/when-a-page-looks-more-complete-than-it-is/",
  "/writing/inference-speed-is-communication-speed/",
  "/writing/what-should-an-accelerator-agree-with/",
  "/writing/how-a-20-ms-pause-changes-a-gpu-benchmark/",
  "/writing/hexagon-and-adreno-accelerator-paths/",
  "/writing/mainline-linux-7-2-on-a-oneplus-12/",
  "/about/",
  "/404.html",
];
const viewports = [
  { name: "1440", width: 1440, height: 1000 },
  { name: "390", width: 390, height: 844 },
];

await mkdir("design/audit", { recursive: true });
const browser = await chromium.launch();
const results = [];

for (const viewport of viewports) {
  const context = await browser.newContext({ viewport });
  for (const path of pages) {
    const page = await context.newPage();
    const response = await page.goto(base + path, { waitUntil: "networkidle" });
    const axe = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    const headings = await page.evaluate(() =>
      Array.from(document.querySelectorAll("h1,h2,h3,h4,h5,h6")).map((node) => ({
        level: Number(node.tagName.slice(1)),
        text: node.textContent?.trim().replace(/\s+/g, " ").slice(0, 90),
      })),
    );
    results.push({
      path,
      viewport: viewport.name,
      status: response?.status() ?? null,
      violations: axe.violations.map((violation) => ({
        id: violation.id,
        impact: violation.impact,
        help: violation.help,
        nodes: violation.nodes.map((node) => node.target),
      })),
      overflow,
      headings,
    });
    await page.close();
  }
  await context.close();
}

await writeFile("design/audit/report.json", JSON.stringify(results, null, 2));
const failures = results.filter(
  (result) => result.violations.length > 0 || result.overflow.scrollWidth > result.overflow.innerWidth,
);
console.log(JSON.stringify({
  pages: results.length,
  failures: failures.length,
  details: failures,
}, null, 2));

await browser.close();
