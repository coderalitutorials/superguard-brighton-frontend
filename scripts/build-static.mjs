import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { build } from "vite";

const root = fileURLToPath(new URL("../", import.meta.url));
const dist = join(root, "dist");
const origin = "https://superguardpestcontrol.uk";
const temp = await mkdtemp(join(root, ".superguard-static-"));

function escapeMarkup(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

try {
  await build({
    root,
    build: {
      outDir: dist,
      emptyOutDir: true,
    },
  });

  await build({
    root,
    build: {
      ssr: join(root, "src", "entry-static.jsx"),
      outDir: temp,
      copyPublicDir: false,
    },
  });

  const entry = pathToFileURL(join(temp, "entry-static.js")).href;
  const { publicRoutes, renderPage } = await import(entry);

  const template = await readFile(join(dist, "index.html"), "utf8");
  const mount = /<div\s+id=["']root["']\s*>\s*<\/div>/i;

  if (!mount.test(template)) {
    throw new Error('Expected an empty <div id="root"></div> in client/index.html.');
  }

  const cleanTemplate = template
    .replace(/<title\b[^>]*>[\s\S]*?<\/title>/gi, "")
    .replace(/<meta\b(?=[^>]*\bname=["']description["'])[^>]*>/gi, "")
    .replace(/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*>/gi, "");

  const pages = publicRoutes.map(({ path, title, description }) => {
    const canonical = new URL(path, origin).href;
    const head = [
      `<title>${escapeMarkup(title)}</title>`,
      `<meta name="description" content="${escapeMarkup(description)}">`,
      `<link rel="canonical" href="${escapeMarkup(canonical)}">`,
    ].join("\n");

    const markup = renderPage(path);
    const html = cleanTemplate
      .replace(/<\/head>/i, () => `${head}\n</head>`)
      .replace(
        mount,
        () => `<div id="root" data-prerendered="${escapeMarkup(path)}">${markup}</div>`,
      );

    return { path, canonical, html };
  });

  for (const { path, html } of pages) {
    const folder = join(dist, path.slice(1));
    await mkdir(folder, { recursive: true });
    await writeFile(join(folder, "index.html"), html);
  }

  const sitemapEntries = pages
    .map(({ canonical }) => `  <url><loc>${escapeMarkup(canonical)}</loc></url>`)
    .join("\n");

  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    sitemapEntries,
    "</urlset>",
    "",
  ].join("\n");

  await writeFile(join(dist, "sitemap.xml"), sitemap);
  console.log(`Generated ${pages.length} static pages in dist/.`);
} finally {
  await rm(temp, { recursive: true, force: true });
}