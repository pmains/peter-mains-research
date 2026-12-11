# Peter Mains | Research & Projects

A responsive personal research site: three project paths, a writing archive,
and a record of local inference experiments.

This project is isolated from the existing OrationMail site and the two
business sites. Nothing here publishes, deploys, or changes those properties.

## Where the site lives

- Live: <https://petemains.com/>
- Fallback: <https://pmains.github.io/peter-mains-research/> redirects to the domain
- Local: <http://127.0.0.1:4321/> while the preview server runs

Pushes to `main` deploy through `.github/workflows/deploy.yml`. The site is
served from the domain root, so `BASE_PATH` is unset; the build uses
`SITE_URL=https://petemains.com`. `public/CNAME` pins the custom domain.

If the local server is not running:

```bash
npm install
npm run build
python3 -m http.server 4321 --directory dist
```

Then open <http://127.0.0.1:4321/>. The site is static Astro output.

## Publishing changes

```bash
npm run check     # type-check the Astro files
npm run build     # verify the static build
git add -A
git commit -m "Describe the change"
git push origin main
```

GitHub Pages rebuilds and deploys on every push to `main` (about 30–60
seconds). To see the new build locally, run `npm run build` and reload
<http://127.0.0.1:4321/>.

## Structure

- `src/pages/index.astro` — homepage with the three main paths
- `src/pages/poliscopic/` — Poliscopic research/pilot page
- `src/pages/orationmail/` — OrationMail research view, linked to the separate public product site
- `src/pages/research/` — distributed AI research hub and publisher cards
- `src/pages/writing/` — writing index plus twenty-two pieces (client briefs and technical notes)
- `src/pages/consulting/` — consulting offer, engagement models, and contact
- `src/pages/about/` — about, selected projects, web work, colophon
- `src/components/ModelCard.astro` — publisher/architecture card
- `src/data/posts.ts` — blog metadata
- `src/data/models.ts` — four model-study metadata records
- `design/inkling/` — prompts, raw responses, and rendered Inkling previews
- `design/audit/` — axe and overflow report
- `design/screenshots/` — review screenshots

## Content coverage

Blog drafts cover:

1. speculative decoding
2. operation fusion and macro-kernels
3. layer and expert placement
4. prefix caching
5. thermal policy
6. Kimi Linear 48B (Mac)
7. Qwen3.8 Flash-Next (three phones)
8. Inkling 2 Mini (four phones)
9. Qwen4-35B-A3B (four phones)
10. inference speed and communication speed
11. Hexagon and Adreno accelerator paths
12. mainline Linux 7.2 on the OnePlus 12
13. a 45-second model in a voice app
14. what an accelerator should agree with
15. how a 20 ms pause changes a GPU benchmark
16. a newsletter pipeline that reported timeouts while it worked
17. verifying a newsletter that synthesizes the week
18. low-contrast OCR, table layout, and generative OCR routing

Client briefs (written for prospective clients):

19. making a slow model feel instant
20. trusting extracted data
21. scheduled AI jobs that tell the truth
22. what on-device inference actually costs

The writing separates block replays from full requests, observed results from
targets, and historical controls from matched measurements. The Inkling
material keeps the perfect-proposal verifier result separate from production
n-gram drafting. The placement note treats a worker-blocked path as a possible
RPC wait rather than assuming transport is the cause.

## Privacy and publication

- Pages are indexable; `robots.txt` allows the site.
- No analytics, trackers, third-party embeds, or external font requests.
- No private prompts, account data, internal addresses, or filesystem paths
  appear in the site output.
- OrationMail links to the existing public product site; it does not reproduce
  or replace it.
- The two business sites are linked as external work examples only.

## Design experiment

- Comparison page: `/design/inkling/`
- Reconstructed original: `/design/inkling/original.html`
- Repaired variant: `/design/inkling/edited.html`
- Prompts, raw responses, run receipt, and comparison notes: `design/inkling/`
  and `design/COMPARISON.md`

## Verification

```bash
npm run check
npm run build
node scripts/audit.mjs
```

The audit runs axe WCAG 2.2 AA checks and a horizontal-overflow check at 1440 px
and 390 px across 23 pages × 2 viewports (46 checks): homepage, project pages,
consulting, writing index, fifteen full articles, about page, and 404 page.
