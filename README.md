# QYRIXX (React + Vite + React Router + Firebase Auth)

## Run
```
npm install
npm run dev        # http://localhost:5173
npm run build      # output in dist/
```
Deploy `dist/` to Netlify/Vercel (`public/_redirects` and `vercel.json` handle page routing).

## Login (Phone OTP + Google)
1. Firebase console: create project, add a Web app, copy keys into `.env` (see `.env.example`).
2. Authentication > Sign-in method: enable **Phone** and **Google**.
3. Authentication > Settings > Authorized domains: add `localhost` and your live domain.
4. Real SMS OTP needs the Blaze plan; use Firebase test phone numbers for free testing.
Projects/Products are hidden behind login in the browser only. Do not put private data there; real protection needs a backend.

## Backend, CRM and email alerts (set up once)
Every enquiry, booking, domain request, support request and website-publish request is sent to `POST /api/lead`
(`api/lead.js` on Vercel, code in `server/lead.js`). It saves the request in **Firestore** and **emails the team**.

1. Firebase console > **Firestore Database** > Create database (production mode).
2. Firestore > **Rules**: paste `firestore.rules` from this repo and Publish. The admin email in that file
   (`qyrixx2026@gmail.com`) is the only account that can read the CRM.
3. Gmail account `qyrixx2026@gmail.com`: turn on 2-Step Verification, then Google Account > Security >
   **App passwords** > create one (16 characters).
4. Vercel > Project > Settings > **Environment Variables** (Production and Preview):
   - `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_APP_ID`
   - `VITE_ADMIN_EMAILS=qyrixx2026@gmail.com`
   - `GMAIL_USER=qyrixx2026@gmail.com`, `GMAIL_APP_PASSWORD=<the app password>`, `LEAD_NOTIFY_TO=qyrixx2026@gmail.com`
   Then redeploy.
5. Log in to the dashboard with Google as `qyrixx2026@gmail.com`: the sidebar shows **CRM** (`/app/crm`).

Without these settings the site still works: requests are kept in the visitor's browser (demo mode) and nothing is emailed.
`npm run dev` runs the same API locally and reads the same variables from `.env`.

## Website studio
Dashboard > **My websites** (`/app/sites`) or any template card opens the studio (`/studio/:id`): edit text on the page,
replace pictures, change colours / fonts / corner roundness, add, move, hide or delete sections, preview on desktop,
tablet and phone, undo / redo. Sites autosave to Firestore (`sites` collection, one owner per site).
**Publish** puts the site live at once at `/s/<link-name>` (the customer picks the name, e.g. `/s/saffron`) (Firestore `published` collection, readable by anyone) and shows the
link with Copy / WhatsApp / Email buttons. **Update live site** republishes, **Unpublish** takes it down. Connecting an own
domain is optional and still sends a request to the CRM. After this update, paste `firestore.rules` into
Firebase console > Firestore > Rules and Publish, or the `published` collection is blocked.
Own sub-domain links (`saffron.qyrixx.in`): buy the domain, add `qyrixx.in` and `*.qyrixx.in` to the Vercel project
(wildcard domains need Vercel nameservers), then set `VITE_SITES_DOMAIN=qyrixx.in` in Vercel and redeploy.
Templates (12) live in `src/studio/templates.js`; their pictures are in `public/assets/studio/`.

## Service page videos
Every category has three short product videos in `public/assets/videos/svc/` (listed in `SERVICE_VIDEOS_BY_CAT`).
They are drawn in `tools/media/svc-scenes.js` and rendered with `node tools/media/render-services.cjs` while `npm run dev` runs.

## What is new in this version
- **Theme**: white page with a soft sky-blue / purple glow on the sides. Buttons are black or blue only. Hero content is centred.
- **Animations from the Wix reference**: rotating blurred circles, shimmering "Ask QYRIXX about ..." text, word slider, marquee, coverflow gallery, FAQ accordion, filling process line, counters, scroll reveal. All in `src/fx.jsx` and `src/styles.css`.
- **Homepage sections** (`src/Sections.jsx`): hero + ask bar, services showcase (pick a category, see its services), website demo videos, Product of the week, Domain finder, process, stats, packages, FAQ, about, CTA.
- **Services menu** (`src/Shell.jsx`): click a category, its sub-categories appear, click one and it opens in a **new tab**.
- **Service page** (`src/Pages.jsx`): animated illustration (loop), parallax images, scroll progress bar, marquee, process line.
- **Images**: every category has an animated SVG scene in `src/Art.jsx`; each service gets its own colours automatically. Posters are drawn in `src/Media.jsx`. No image files to maintain.
- **Chatbot** (`src/Chatbot.jsx`): floating assistant on the website and dashboard. It answers from your price list and FAQ (rule-based, no AI API, no server).
- **Languages**: English, Tamil, Hindi (switch in the header). Texts are in `src/i18n.jsx`.
- **After login** (`src/Dashboard.jsx`, route `/app`): Wix-Studio style dashboard. Sidebar with Services (click a category to expand its sub-services), Discover page with templates, demo videos, reels and posters. Projects and Products now live at `/app/projects` and `/app/products`.

## Things you should know
- **Demo videos** are animated website mock-ups. To use real recordings put `.mp4` files in `public/assets/videos/` and list them in `DEMO_VIDEOS` in `src/config.js`.
- **Reels / posters** are built from `REELS` and `POSTERS` in `src/config.js` (service names, prices come from `data.js`).
- **Product of the week** changes automatically every calendar week through `PRODUCTS_OF_WEEK` in `src/config.js`.
- **Domain finder** asks Google's public DNS service from the visitor's browser. It is only a hint; the registrar confirms availability.
- **Dashboard preview**: while Firebase keys are NOT set, the Login page shows "Preview the dashboard (demo mode)". It disappears once Firebase is configured.
- **Translations**: Tamil and Hindi texts should be checked by a native speaker. Service names and short category descriptions in `data.js` stay in English.
- Fonts (Sora, Noto Sans Tamil, Noto Sans Devanagari) load from Google Fonts. Login, Contact and legal pages are English only.

## Edit
- `src/config.js`: email, social links, admin emails, PROJECTS, PRODUCTS, PRODUCTS_OF_WEEK, DEMO_VIDEOS, REELS, POSTERS. The phone number is not shown anywhere on the site.
- `src/i18n.jsx`: all website texts in English / Tamil / Hindi (hero lines are here now, not in config).
- `src/data.js`: services, prices, packages.
- `public/assets/awing.svg` and `logo-light.svg`: logo (dark and light versions). `project.svg` / `product.svg`: placeholders for the Projects and Products pages.
- Legal pages: `src/legal.js` (drafts, need legal review).

## Where to change pictures and videos (src/config.js)
- Hero video (big frame on the homepage): copy an .mp4 to `public/assets/videos/` and set `HERO_VIDEO='/assets/videos/hero.mp4'`. Empty = picture (`HERO_POSTER`).
- 7 demo videos: set `DEMO_VIDEOS` (order: Restaurant, Clinic, Clothing store, Real estate, Agency, Portfolio, School). `DEMO_POSTERS` are the pictures shown until a video is added.
- Pictures: `CAT_IMAGES` (homepage services, `public/assets/services/`), `FAQ_IMAGES` (`public/assets/faq/`), `GALLERY` (sliding rows, `public/assets/img/`). Dashboard posters: `public/assets/posters/`; reels: `public/assets/reels/` (rendered with `node tools/media/render.cjs reels`).
- Logo: `public/assets/logo.svg`. Founder photo for the About page: `public/assets/about.jpg`.
- Prices are hidden everywhere except the Pricing page (`/pricing`): packages + calculator (prices come from `src/data.js`).


## CRM, online payments and Logo & Brand Studio

**Leads go to the QYRIXX CRM.** Every form on the site (enquiry, booking, domain, support, chat,
studio publish) posts to `/api/lead`, which forwards it to the CRM (`server/crm.js`). Firestore is
used only if the CRM is not configured. Set on the website project in Vercel:
`CRM_URL` (CRM address) and `CRM_INBOUND_KEY` (same value as `INBOUND_SECRET` in the CRM).

**Online payments (Razorpay)** — `server/pay.js`, `api/pay.js`, `src/pay.js`.
- `/pay` — customers pay the 50% project advance. The CRM lead page makes a ready link
  (`/pay?total=…&ref=<lead id>`), so the payment lands on that lead.
- Logo (₹499) and Brand kit (₹1,499) in the Logo & Brand Studio; upgrade costs the difference.
- The server decides every amount and verifies the Razorpay signature before anything unlocks;
  verified payments are recorded in the CRM.
- Vercel variables: `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`; optional `PRICE_LOGO`,
  `PRICE_BRANDKIT` (also update `LOGO_PRICES` in `src/config.js`).
- Without keys, a demo payment is used on localhost and preview deployments; on production the
  payment buttons answer "Online payment is being set up".

**Logo & Brand Studio** — `/app/logo` (`src/studio/LogoMaker.jsx`, `logogen.js`).
Type a business name → 12 logo ideas (12 fonts, 14 colour sets, 20 icons, 4 layouts) → customise →
preview the brand kit → pay → download a .zip (SVG + PNG; brand kit adds brand guide, business cards,
social profile and cover). Text is turned into outlines with the OFL fonts in `public/fonts/logo`.
Unpaid previews are protected (`guard.js`): watermarked canvases only (the clean logo is never in the
page before payment), hidden when the window loses focus / app switcher opens / screenshot keys are
pressed, right-click, drag, long-press and printing blocked. Note: no website can fully block
system screenshots on phones or laptops; the watermark is what makes them useless.
