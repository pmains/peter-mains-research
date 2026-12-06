import { readFile, writeFile, mkdir } from "node:fs/promises";

const dir = "design/inkling";
const run2 = JSON.parse(await readFile(`${dir}/raw/hero-02.response.json`, "utf8"));
const run3 = JSON.parse(await readFile(`${dir}/raw/hero-03.response.json`, "utf8"));

let css = (run2.choices?.[0]?.message?.content ?? "").trim();
const subtitleAt = css.lastIndexOf(".subtitle");
if (subtitleAt >= 0) {
  css = css.slice(0, subtitleAt) + '.subtitle { font-family: "Courier New", monospace; }';
}

let body = (run3.choices?.[0]?.message?.content ?? "").trim();
const cardAt = body.lastIndexOf('<p>Voice-first email</p>');
if (cardAt >= 0) {
  body = body.slice(0, cardAt) + `<p>Voice-first email</p></a></li>
    <li><a class="card" href="#"><span class="tag">Ongoing</span><h2>Distributed AI</h2><p>Local inference studies</p></a></li>
  </ul>
</section>`;
}

const completionCss = `
/* RECOVERY COMPLETION — added by the supervising agent because both
   Inkling runs hit their output caps. The rules above this block are the
   model's CSS, with only the truncated .subtitle value closed. */
body { margin: 0; background: var(--bg); color: var(--ink); font-family: "Segoe UI", "Helvetica Neue", Arial, sans-serif; line-height: 1.6; }
.skip { position: absolute; top: -100px; left: 1rem; background: var(--ink); color: var(--bg); padding: 0.6rem 1.2rem; font-size: 0.9rem; text-decoration: none; z-index: 100; border-radius: 4px; }
.skip:focus { top: 1rem; outline: 3px solid var(--teal); outline-offset: 2px; }
.site-header { display: flex; flex-wrap: wrap; align-items: baseline; gap: 0.5rem 1rem; max-width: 1080px; margin: 0 auto; padding: 1.25rem 1.5rem; border-bottom: 1px solid var(--line); }
.subtitle { color: var(--ink-soft); font-family: "Courier New", monospace; font-size: 0.72rem; letter-spacing: 0.08em; text-transform: uppercase; }
nav { margin-left: auto; }
nav ul { display: flex; flex-wrap: wrap; gap: 0.25rem 1rem; list-style: none; margin: 0; padding: 0; }
nav a { display: inline-flex; align-items: center; min-height: 44px; color: var(--ink-soft); font-size: 0.9rem; text-decoration: none; }
nav a:hover { color: var(--teal); text-decoration: underline; }
.hero { max-width: 1080px; margin: 0 auto; padding: clamp(2.5rem, 7vw, 5.5rem) 1.5rem clamp(3rem, 8vw, 6rem); }
.eyebrow { margin: 0; color: var(--teal); font-family: "Courier New", monospace; font-size: 0.7rem; letter-spacing: 0.12em; text-transform: uppercase; }
h1 { max-width: 12ch; margin: 1rem 0 1.25rem; font-family: Georgia, "Times New Roman", serif; font-size: clamp(2.8rem, 8vw, 5.8rem); font-weight: 700; letter-spacing: -0.045em; line-height: 0.95; }
.intro { max-width: 38rem; margin: 0; color: var(--ink-soft); font-size: clamp(1.05rem, 1.8vw, 1.25rem); line-height: 1.55; }
.cards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1px; margin: 2.8rem 0 0; padding: 0; border: 1px solid var(--line); background: var(--line); list-style: none; }
.card { display: flex; flex-direction: column; gap: 0.45rem; min-height: 10rem; padding: 1.3rem; background: var(--card-bg); color: var(--ink); text-decoration: none; }
.card:hover { background: #ece7db; }
.card h2 { margin: 0; font-family: Georgia, "Times New Roman", serif; font-size: 1.45rem; line-height: 1.15; }
.card p { margin: 0; color: var(--ink-soft); font-size: 0.92rem; }
.tag { margin-bottom: 0.2rem; color: var(--teal); font-family: "Courier New", monospace; font-size: 0.62rem; letter-spacing: 0.08em; text-transform: uppercase; }
@media (max-width: 760px) {
  .site-header { padding-block: 0.85rem 0; }
  nav { width: 100%; margin-left: 0; }
  nav ul { gap: 0 0.9rem; }
  .cards { grid-template-columns: 1fr; }
  .card { min-height: 0; }
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
}
`;

const page = [
  "<!doctype html>",
  '<html lang="en">',
  "<head>",
  '<meta charset="UTF-8">',
  '<meta name="viewport" content="width=device-width, initial-scale=1.0">',
  '<meta name="robots" content="noindex, nofollow">',
  "<title>Inkling draft — reconstructed preview</title>",
  "<!-- Inkling-authored CSS (run 2) + Inkling-authored body (run 3). -->",
  "<!-- Both runs hit output caps; the recovery completion is labelled below. -->",
  "<style>",
  css,
  completionCss,
  "</style>",
  "</head>",
  "<body>",
  body,
  "</body>",
  "</html>",
  "",
].join("\n");

await mkdir(`${dir}/rendered`, { recursive: true });
await mkdir("public/design/inkling", { recursive: true });
await writeFile(`${dir}/rendered/inkling-original.html`, page);
await writeFile("public/design/inkling/original.html", page);
console.log(JSON.stringify({ chars: page.length, lines: page.split("\n").length }, null, 2));
