// Netlify build: copies the site into dist/ and fills in the site's domain.
//
// The site lives at https://khadkasaru.com.np. That address is used for the
// canonical link, social previews, sitemap.xml and robots.txt, so search
// engines and shared links always point at the custom domain, even on deploys
// made before it is set as the primary domain in Netlify.
//
// Run locally: node build.js
//              SITE_URL=http://localhost:8080 node build.js   (to preview links locally)

const fs = require("fs");
const path = require("path");

const root = __dirname;
const out = path.join(root, "dist");
const SITE_DOMAIN = "https://khadkasaru.com.np";
const siteUrl = (process.env.SITE_URL || SITE_DOMAIN).replace(/\/+$/, "");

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

// No netlify.app -> custom domain redirect here on purpose: Netlify does that
// itself once the custom domain's DNS and HTTPS are verified, and a manual rule
// would break the site while the domain is not live yet.

console.log(`Built dist/ for ${siteUrl}`);
