import { chromium } from "playwright";

const base = process.env.BASE_URL || "http://127.0.0.1:4321";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
await page.goto(base + "/", { waitUntil: "networkidle" });

await page.keyboard.press("Tab");
const firstFocus = await page.evaluate(() => ({
  tag: document.activeElement?.tagName,
  className: document.activeElement?.className,
  text: document.activeElement?.textContent?.trim(),
}));

await page.keyboard.press("Enter");
await page.waitForTimeout(250);
const afterSkip = await page.evaluate(() => ({
  hash: location.hash,
  activeId: document.activeElement?.id,
  mainTop: document.getElementById("main")?.getBoundingClientRect().top,
}));

const nav = await page.evaluate(() =>
  Array.from(document.querySelectorAll(".nav__link")).map((link) => ({
    text: link.textContent?.trim(),
    height: link.getBoundingClientRect().height,
  })),
);

const focusStyle = await page.evaluate(() => {
  const link = document.querySelector(".nav__link");
  link?.focus();
  if (!link) return null;
  const style = getComputedStyle(link);
  return { outlineStyle: style.outlineStyle, outlineWidth: style.outlineWidth };
});

const internal = await page.evaluate(() =>
  Array.from(new Set(Array.from(document.querySelectorAll("a[href^='/']")).map((a) => a.getAttribute("href"))))
    .filter(Boolean),
);

const linkResults = [];
for (const href of internal) {
  const response = await page.request.get(base + href);
  linkResults.push({ href, status: response.status() });
}

console.log(JSON.stringify({ firstFocus, afterSkip, nav, focusStyle, linkResults }, null, 2));
await browser.close();
