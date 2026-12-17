# Mobi World Trading – Corporate Website

Static corporate website for **Mobi World Trading** (mobiworldtrading.com), built with [Astro](https://astro.build) and deployed to **GitHub Pages** through GitHub Actions. No backend, database, CMS, analytics or external runtime services.

## Project layout

```
public/                 Files copied as-is: CNAME, robots.txt, favicons, images
  images/               Logo, illustrations, Open Graph image
src/data/company.ts     ★ Company details, navigation and the 5 product categories
src/layouts/Layout.astro  Shared <head> (SEO, Open Graph, structured data) + header/footer
src/components/         Header, Footer, call-to-action
src/pages/              index, about, products-services, contact, privacy-policy
src/styles/global.css   All styling
.github/workflows/deploy.yml  Automatic build + deploy on push to main
```

## 1. Local development

Requires Node.js 20 or newer.

```bash
npm install
npm run dev        # http://localhost:4321
```

## 2. Production build

```bash
npm run build      # outputs static site to dist/
npm run preview    # serve dist/ locally to check it
```

## 3. GitHub repository setup

1. Create an empty repository on GitHub (e.g. `mobiworldtrading-website`). Do **not** add a README or licence.
2. In this folder:
   ```bash
   git init
   git add .
   git commit -m "Initial website"
   git branch -M main
   git remote add origin https://github.com/<your-account>/<repo>.git
   git push -u origin main
   ```

## 4. Enable GitHub Pages with GitHub Actions

1. In the repository go to **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Go to the **Actions** tab. The *Deploy to GitHub Pages* workflow runs on every push to `main` (you can also run it manually). Wait for a green tick.

The workflow runs `npm ci`, `npm run build`, and publishes `dist/`. With GitHub Actions publishing, the custom domain is stored in the repository's Pages settings and a `CNAME` file is not required (GitHub ignores it). We keep `public/CNAME` anyway; it is harmless and keeps the site portable to branch-based or other static hosting.

## 5. Configure the custom domain

1. Add the domain in GitHub **before** creating the DNS records (this prevents domain takeover). **Settings → Pages → Custom domain**: enter `mobiworldtrading.com` and click **Save**. 
2. GitHub will say the DNS check is pending until you finish step 6.
3. Optional but recommended: verify the domain under your GitHub account/organisation **Settings → Pages → Add a domain**, which prevents others from taking over the domain.

## 6. DNS records in BigRock

Log in to BigRock → **Domain Management → mobiworldtrading.com → DNS Management** (the exact wording may vary).

Add these records for the apex (root) domain (host `@`):

| Type | Host | Value |
|------|------|-------|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |

Optional IPv6 (AAAA, host `@`; if you add AAAA records, keep the A records too): `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`.

GitHub recommends also using a `www` subdomain; when both are configured, GitHub redirects between them. For `www`, add:

| Type | Host | Value |
|------|------|-------|
| CNAME | www | `<your-github-username>.github.io` |

Remove any existing **A or CNAME records for `@` or `www` that point elsewhere** (e.g. BigRock parking/forwarding), otherwise they will conflict. Check the current IPs in [GitHub's documentation](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) before adding them, as GitHub may update them. DNS changes can take from minutes up to 24–48 hours.

### Preserve existing email DNS records

If the domain already has working email, **do not delete or edit** these records. They are unrelated to the website and GitHub Pages does not need them changed:

- **MX** records (mail servers)
- **TXT** records for **SPF** (`v=spf1 …`), **DKIM** (e.g. `selector._domainkey`), **DMARC** (`_dmarc`), and any domain-verification TXT records
- **CNAME** records used by the email provider (e.g. `autodiscover`, `mail`, DKIM selectors)

Safe procedure: before changing anything, screenshot or export the full DNS list. Then only **add** the GitHub A records and the `www` CNAME, and only **remove** old A/CNAME records for `@`/`www` that you are replacing. Never use "reset DNS" or switch nameservers away from BigRock without recreating every email record. If the domain previously used an `@` A record for a webmail or other service, confirm with your email provider before replacing it.

## 7. Enable HTTPS

1. After DNS has propagated, return to **Settings → Pages**. GitHub verifies the domain and issues a free certificate automatically (the option can take up to 24 hours to become available).
2. Tick **Enforce HTTPS**.
3. If the checkbox is greyed out, wait and refresh; confirm DNS is correct.

## 8. Updating and redeploying the website

- Edit content, commit and push to `main`; GitHub Actions rebuilds and redeploys automatically (about 1–2 minutes).
- **Company details** (phone, email, address, product lists): edit `src/data/company.ts` only. They update everywhere, including the structured data.
- **Page text**: edit the matching file in `src/pages/`.
- **Images**: add files to `public/images/` and reference them as `/images/<name>`.
- **Colours / spacing**: top of `src/styles/global.css`.
- **New page**: add a file in `src/pages/`, add it to `nav` in `src/data/company.ts`, and it will appear in the sitemap automatically.

## What is generated for SEO

Page titles and meta descriptions, canonical URLs (`https://mobiworldtrading.com`), Open Graph tags, `sitemap-index.xml` / `sitemap-0.xml`, `robots.txt`, favicons from the logo, and Organization structured data using only the supplied company details.

## Notes

- All assets (including the Inter font, via `@fontsource-variable/inter`) are bundled locally; no third-party requests at runtime.
- Illustrations are original vector artwork created for this site. They can be replaced with licensed photography by dropping files into `public/images/` and updating the paths in `src/data/company.ts` and `src/pages/index.astro`.
- The site does not claim reseller status, partnerships or certifications, and shows no third-party logos. Keep it that way unless verified.
