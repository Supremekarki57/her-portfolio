// Netlify build: copies the site into dist/ and fills in the live domain.
//
// Netlify sets the URL environment variable to the site's primary domain.
// It is https://sarukhadka.netlify.app today. When a custom domain is added
// and set as primary in Netlify, URL becomes that domain on the next deploy,
// and everything below (canonical link, social previews, sitemap, robots.txt,
// redirect from the old netlify.app address) follows automatically.
//
// Run locally: node build.js            (uses http://localhost:8080)
//              URL=https://example.com node build.js

const fs = require("fs");
const path = require("path");

const root = __dirname;
const out = path.join(root, "dist");
const NETLIFY_HOST = "https://sarukhadka.netlify.app";
const siteUrl = (process.env.URL || "http://localhost:8080").replace(/\/+$/, "");

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out);

// Copy static files
for (const f of ["style.css"]) fs.copyFileSync(path.join(root, f), path.join(out, f));
fs.cpSync(path.join(root, "img"), path.join(out, "img"), { recursive: true });

// HTML with the domain filled in
const html = fs.readFileSync(path.join(root, "index.html"), "utf8").replaceAll("%SITE_URL%", siteUrl);
fs.writeFileSync(path.join(out, "index.html"), html);

// SEO files
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(
  path.join(out, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${siteUrl}/</loc><lastmod>${today}</lastmod></url>
</urlset>
`
);
fs.writeFileSync(path.join(out, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);

// Once a custom domain is primary, send visitors on the old netlify.app address to it
let redirects = "";
if (siteUrl !== NETLIFY_HOST && !siteUrl.includes("localhost")) {
  redirects += `${NETLIFY_HOST}/* ${siteUrl}/:splat 301!\n`;
}
fs.writeFileSync(path.join(out, "_redirects"), redirects);

console.log(`Built dist/ for ${siteUrl}`);
