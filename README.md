# The Framework – website

## 1. What it is
A static, framework-free website: plain **HTML + CSS + vanilla JavaScript** (no React, no build step, no npm dependencies).
Pages (About, Free VIP, Mentorship, Results, Legal…) are rendered by a small JS router using URL hashes (`/#mentorship`).
Fonts: system font stack (nothing to download). Images: JPEGs in `assets/img/`.

```
index.html              page shell, SEO / social meta, structured data
assets/css/style.css    all styles (dark/light themes, animations)
assets/js/config.js     ← YOUR SETTINGS (links, IDs, endpoints)
assets/js/main.js       app logic and the text of every page
assets/js/theme.js      applies saved theme before first paint
assets/img/             photo, thumbnails, student and framework results
api/subscribe.js        newsletter function (Vercel)
netlify/functions/      newsletter function (Netlify)
_headers, vercel.json, netlify.toml   security headers + routing
robots.txt, sitemap.xml, favicon.svg
```

## 2. Before you deploy (checklist)
1. **assets/js/config.js**: set `whop` ($65 The Trader’s Framework checkout) and `course` ($30 Framework Mentorship checkout). They are still `#`, so those two checkout buttons do nothing until you add them.
2. Replace `https://www.yourdomain.com` with your domain in `index.html`, `robots.txt`, `sitemap.xml`.
   Linux/Mac: `sed -i 's#https://www.yourdomain.com#https://YOURDOMAIN#g' index.html robots.txt sitemap.xml`
3. Optional: add `ga` (GA4 ID like `G-XXXXXXXXXX`) and `pixel` (Meta Pixel ID) in `config.js`. They load only after a visitor accepts the cookie banner. Clicks on buttons are sent as events named `cta_<button>`, and newsletter signups as `newsletter_subscribe`.
4. Newsletter: see section 4.
5. Have the legal pages (Legal page text in `main.js`) reviewed by a lawyer and add your refund terms and broker partner names.

## 3. Deploy
**Netlify (easiest, supports the newsletter function):** drag the project folder onto app.netlify.com/drop, or connect a Git repo (publish directory `.`, no build command). Then Site settings → Domain management → add your domain and follow the DNS instructions. HTTPS is automatic.

**Vercel:** `npm i -g vercel` then run `vercel --prod` in this folder (framework preset “Other”, no build command). Add the domain under Project → Settings → Domains.

**Cloudflare Pages:** connect the repo, no build command, output directory `/`. `_headers` is applied automatically. The newsletter function is not included for Cloudflare Pages (use Netlify/Vercel, or point `newsletter` in `config.js` at any endpoint).

**Plain hosting / cPanel:** upload everything in this folder to `public_html`. Site works; the newsletter needs an external endpoint (below).

Test locally: `npx serve .` then open http://localhost:3000

## 4. Features that need external services
| Feature | Needs | Notes |
|---|---|---|
| Whop checkout buttons | Whop links in `config.js` | no API needed |
| Newsletter | Email service + serverless function | Included example uses **Mailchimp** (double opt-in, duplicates handled, unsubscribe link is added by Mailchimp). Env vars: `MAILCHIMP_API_KEY`, `MAILCHIMP_SERVER_PREFIX` (e.g. `us21`), `MAILCHIMP_LIST_ID`. Set them in Netlify/Vercel settings, never in the code. Using another provider (Kit, Brevo…) means editing the function. For stronger spam protection add Cloudflare Turnstile. |
| Google Analytics 4 | GA4 ID | `config.js` → `ga` |
| Meta Pixel | Pixel ID | `config.js` → `pixel` |
| YouTube VSL | nothing | video ID in `config.js` → `vsl` |
| Latest-videos feed from YouTube API | NOT built | The three videos in “Learn. Understand. Develop.” are fixed in `main.js` (`var V`). Auto-loading needs a server function + YouTube Data API key (`YOUTUBE_API_KEY`). |
| Student/Framework results | nothing | Add images to `assets/img/` and list them in `main.js` (`RES`, `FRES`). |

## 5. Known limitations
- Sub-pages use `/#page` URLs, so Google indexes essentially the home page only. Unique titles are set per page in the browser, but separate indexable URLs would need real routes (a later upgrade).
- Security headers (HSTS, CSP, etc.) are in `_headers` (Netlify/Cloudflare) and `vercel.json`. Other hosts must set them in their own config.
- No browser tests were run on Safari/Firefox; Chromium smoke-tested at 390, 820 and 1280px.
