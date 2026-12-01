# Saru Khadka · Account Officer Portfolio

Dashboard-style professional portfolio, built with plain HTML and CSS.
Hosted free on Netlify, deployed automatically from this repo's `main` branch.

## Run locally

```
node serve.js
```

Then open http://localhost:8080.

Live at **https://khadkasaru.com.np** (also reachable at `sarukhadka.netlify.app`).

## How deploys work

Netlify runs `node build.js` (set in `netlify.toml`) and publishes `dist/`.
The build fills in `https://khadkasaru.com.np` (set in `build.js`) for the
canonical link, social-media previews, structured data, `sitemap.xml` and
`robots.txt`.

## Connecting khadkasaru.com.np to Netlify

1. Netlify → **Site configuration → Domain management → Add a domain**, enter
   `khadkasaru.com.np`. Netlify adds `www.khadkasaru.com.np` too.
2. Point the domain at Netlify. `.np` domains are managed at
   [register.com.np](https://register.com.np), which only lets you set
   nameservers, so use Netlify DNS:
   - In Netlify, choose **Set up Netlify DNS** for the domain and copy the
     four nameservers it shows (`dns1.p0X.nsone.net` …).
   - At register.com.np, log in → your domain → **Update nameservers**, and
     enter those Netlify nameservers (Primary, Secondary, …). Approval by the
     .np registry can take from a few hours to a couple of days.
3. Once DNS resolves, Netlify issues HTTPS (Let's Encrypt) automatically.
   Make `khadkasaru.com.np` the **primary domain**. Netlify then redirects
   `www.khadkasaru.com.np` and `sarukhadka.netlify.app` to it.
4. Optional: add the site in [Google Search Console](https://search.google.com/search-console)
   and submit `https://khadkasaru.com.np/sitemap.xml`.
