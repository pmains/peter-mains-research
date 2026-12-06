// @ts-check
import { defineConfig } from "astro/config";
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

// GitHub Pages project sites serve from a subpath; local preview stays at root.
const base = process.env.BASE_PATH || "/";
const site = process.env.SITE_URL || undefined;
const prefix = base.replace(/\/$/, "");

// Authored links are root-relative ("/writing/"). Prefix them for the deployed
// base path without making every page carry a link helper. Astro has already
// prefixed its own assets, so those are left alone.
function prefixBaseLinks() {
  return {
    name: "prefix-base-links",
    hooks: {
      "astro:build:done": async ({ dir }) => {
        if (!prefix) return;
        const walk = async (path) => {
          for (const entry of await readdir(path, { withFileTypes: true })) {
            const full = join(path, entry.name);
            if (entry.isDirectory()) {
              await walk(full);
            } else if (entry.name.endsWith(".html")) {
              const html = await readFile(full, "utf8");
              const next = html.replace(
                /(href|src)="(\/[^"]*)"/g,
                (match, attr, url) => {
                  if (url.startsWith("//")) return match;
                  if (url === prefix || url.startsWith(prefix + "/")) return match;
                  return `${attr}="${prefix}${url}"`;
                },
              );
              if (next !== html) await writeFile(full, next);
            }
          }
        };
        await walk(dir.pathname);
      },
    },
  };
}

export default defineConfig({
  output: "static",
  base,
  site,
  trailingSlash: "always",
  build: { format: "directory" },
  devToolbar: { enabled: false },
  integrations: [prefixBaseLinks()],
});
