# Saru Khadka · Account Officer Portfolio

Dashboard-style professional portfolio, built with plain HTML and CSS.
Hosted free on Netlify, deployed automatically from this repo's `main` branch.

## Run locally

```
node serve.js
```

Then open http://localhost:8080.

## How deploys work

Netlify runs `node build.js` (set in `netlify.toml`) and publishes `dist/`.
The build fills in the site's live domain from Netlify's `URL` variable, so the
canonical link, social-media previews, `sitemap.xml` and `robots.txt` always
point at the current primary domain.

## Connecting a custom domain

Nothing in the code needs to change. After buying the domain:

1. Netlify → **Site configuration → Domain management → Add a domain**, enter
   the domain (for example `sarukhadka.com`). Netlify adds the `www` version too.
2. Point the domain at Netlify, either way works:
   - **Easiest:** at your registrar, change the nameservers to the four Netlify
     DNS nameservers Netlify shows you.
   - **Or keep your registrar's DNS:** add an `A` record for `@` →
     `75.2.60.5`, and a `CNAME` for `www` → `sarukhadka.netlify.app`.
3. Make the new domain the **primary domain** in Netlify. HTTPS (Let's Encrypt)
   is issued automatically once DNS is live.
4. **Deploys → Trigger deploy** once, so the build picks up the new domain. From
   then on, visitors to `sarukhadka.netlify.app` are redirected to the new domain.
