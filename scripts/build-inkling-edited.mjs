import { readFile, writeFile } from "node:fs/promises";

const source = await readFile("public/design/inkling/original.html", "utf8");

const repairCss = `
/* EDITED VARIANT — repairs only, added after the reconstructed original.
   The change list is in the local experiment notes. */
:root { --line: #d9d1c1; }
html { -webkit-text-size-adjust: 100%; }
body { overflow-wrap: anywhere; }
main:focus { outline: none; }
.site-header { align-items: center; }
nav a { text-underline-offset: 0.18em; }
nav a:hover { text-decoration: underline; }
nav a[aria-current="page"] { color: var(--teal-dark); text-decoration: underline; }
.cards { gap: 1rem; border: 0; background: transparent; }
.card { border: 1px solid var(--line); background: var(--card-bg); }
.card:focus-visible { outline: 3px solid var(--teal); outline-offset: 3px; }
h1 { text-wrap: balance; }
@media (max-width: 760px) {
  .site-header { gap: 0.35rem 0.75rem; }
  nav { width: 100%; }
  nav ul { gap: 0 0.65rem; }
  nav a { font-size: 0.82rem; min-height: 44px; }
  .hero { padding-inline: 1.1rem; }
  h1 { font-size: clamp(2.7rem, 15vw, 4rem); }
}
@media (max-width: 380px) {
  nav ul { gap: 0 0.45rem; }
  nav a { font-size: 0.78rem; }
}
`;

let page = source;
page = page.replace(
  "<title>Inkling draft — reconstructed preview</title>",
  `<meta name="description" content="Repaired preview of the Inkling 2 Mini homepage fragment.">
<title>Inkling draft — repaired preview</title>`,
);
page = page.replace(
  '<section class="hero" id="main">',
  `<!-- EDIT: use a main landmark instead of making the hero the skip target. -->
<main id="main">
<section class="hero">`,
);
page = page.replace(
  `  </ul>
</section>
</body>`,
  `  </ul>
</section>
</main>
<!-- EDIT: close the main landmark. -->
</body>`,
);
page = page.replace(
  /href="#"/g,
  'href="/research/"',
);
page = page.replace(
  '<a class="wordmark" href="/research/">Peter Mains</a>',
  '<a class="wordmark" href="/">Peter Mains</a>',
);
page = page.replace(
  '<li><a href="/research/">Poliscopic</a></li>',
  '<li><a href="/poliscopic/">Poliscopic</a></li>',
);
page = page.replace(
  '<li><a href="/research/">OrationMail</a></li>',
  '<li><a href="/orationmail/">OrationMail</a></li>',
);
page = page.replace(
  '<li><a href="/research/">Writing</a></li>',
  '<li><a href="/writing/">Writing</a></li>',
);
page = page.replace(
  '<li><a href="/research/">About</a></li>',
  '<li><a href="/about/">About</a></li>',
);
page = page.replace(
  '<li><a class="card" href="/research/"><span class="tag">Research pilot</span><h2>Poliscopic</h2>',
  '<li><a class="card" href="/poliscopic/"><span class="tag">Research pilot</span><h2>Poliscopic</h2>',
);
page = page.replace(
  '<li><a class="card" href="/research/"><span class="tag">Private pilot</span><h2>OrationMail</h2>',
  '<li><a class="card" href="/orationmail/"><span class="tag">Private pilot</span><h2>OrationMail</h2>',
);
page = page.replace(
  '<li><a class="card" href="/research/"><span class="tag">Ongoing</span><h2>Distributed AI</h2>',
  '<li><a class="card" href="/research/"><span class="tag">Ongoing</span><h2>Distributed AI</h2>',
);
page = page.replace("</style>", repairCss + "</style>");
page = page.replace(
  "<!-- Both runs hit output caps; the recovery completion is labelled below. -->",
  `<!-- Both runs hit output caps; the recovery completion is labelled below. -->
<!-- EDITED VARIANT: repairs are labelled in the CSS and comparison notes. -->`,
);

await writeFile("public/design/inkling/edited.html", page);
await writeFile("design/inkling/rendered/inkling-edited.html", page);
console.log(JSON.stringify({ chars: page.length, hasMain: page.includes('<main id="main">') }, null, 2));
