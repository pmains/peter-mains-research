import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";

const base = "http://127.0.0.1:4321";
const pages = ["/design/inkling/", "/design/inkling/original.html", "/design/inkling/edited.html"];
const viewports = [
  { name: "1440", width: 1440, height: 1000 },
  { name: "390", width: 390, height: 844 },
];

const browser = await chromium.launch();
const results = [];
for (const viewport of viewports) {
  const context = await browser.newContext({ viewport });
  for (const path of pages) {
    const page = await context.newPage();
    await page.goto(base + path, { waitUntil: "networkidle" });
    const axe = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    results.push({
      path,
      viewport: viewport.name,
      violations: axe.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        help: v.help,
        nodes: v.nodes.map((n) => n.target),
      })),
      overflow,
    });
    await page.close();
  }
  await context.close();
}
console.log(JSON.stringify(results, null, 2));
await browser.close();
