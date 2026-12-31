<div align="center">

<img src="docs/badge-animated.svg" alt="NAC — animated notary stamp" width="200" />

# NAC — No AI Content

### The human‑written badge for the open web.

**NAC** is a free, open‑source **notary‑style stamp** that lets authors publicly declare their work
is written by a person — with AI used only to *refine*, never to *generate*.
Paste one line of code, and join a public roll of humans who still write by hand.

🔗 **[nac.imswarnil.com](https://nac.imswarnil.com)**

<br/>

[![License: MIT](https://img.shields.io/badge/License-MIT-157A45.svg)](./LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-14-000000?logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Postgres](https://img.shields.io/badge/Postgres-Neon-336791?logo=postgresql&logoColor=white)](https://neon.tech/)
[![Deploy on Cloudflare](https://img.shields.io/badge/Deploy-Cloudflare_Workers-F38020?logo=cloudflare&logoColor=white)](https://workers.cloudflare.com/)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-157A45.svg)](#-contributing)

<br/>

**[Live demo](https://nac.imswarnil.com) · [Add your site](#-quick-start) · [Who qualifies](#-what-counts-as-humanwritten) · [Browse the roll](https://nac.imswarnil.com/browse)**

</div>

---

## 📸 Screenshots

<div align="center">
<table>
<tr>
<td width="50%"><img src="docs/screenshots/homepage-light.jpg" alt="Homepage, light theme" /><br/><sub align="center">Home, light</sub></td>
<td width="50%"><img src="docs/screenshots/homepage-dark.jpg" alt="Homepage, dark theme" /><br/><sub>Home, dark</sub></td>
</tr>
<tr>
<td width="50%"><img src="docs/screenshots/badge.jpg" alt="The badge maker" /><br/><sub>/badge: four steps, with the real badge beside them</sub></td>
<td width="50%"><img src="docs/screenshots/browse.jpg" alt="Browse page" /><br/><sub>/browse: the public roll</sub></td>
</tr>
</table>
</div>

---

## ✨ Why

> I miss the old web — blogs where a human actually thought and wrote. Using AI to sharpen a
> sentence or pressure‑test an idea is fine. Publishing a soulless, end‑to‑end AI‑generated post
> as your own is not. **This badge is a small, honest signal that a person is still behind the words.**

This isn't anti‑AI. It's **pro‑human**.

---

## 🖼️ The stamp

A modern take on a **notary seal** — with real security‑print detailing (guilloché line‑work, a
microprint ring, and an engraved rosette) so it's distinctive and hard to casually copy. It
**animates onto the page** when it loads: the rings draw themselves stroke‑by‑stroke, then the
whole seal presses in like a real stamp.

<div align="center">
<table>
<tr>
<td align="center"><img src="docs/stamp-light.png" width="260" alt="Light stamp"/><br/><sub><b>Light</b></sub></td>
<td align="center"><img src="docs/stamp-dark.png" width="260" alt="Dark stamp"/><br/><sub><b>Dark</b></sub></td>
</tr>
</table>
</div>

### Nine styles, one signal

Pick whichever fits where your words live — all are generated as inline SVG, so they stay sharp
at any size and carry no image files.

| Style | `data-style` | Best for |
| --- | --- | --- |
| **Notary stamp** | `stamp` *(default)* | Sidebars — the full circular seal |
| **Wax seal** | `wax` | A pressed, molten‑edge mark |
| **Passport visa** | `passport` | "Admitted to the open web" |
| **Postmark** | `postmark` | Hand‑delivered writing |
| **Prize ribbon** | `ribbon` | 100% human, award‑style |
| **Certificate** | `certificate` | Serial‑numbered declaration |
| **Typewriter byline** | `typewriter` | A quiet mono signature |
| **Banner** | `banner` | Footers / about pages |
| **Compact pill** | `compact` | Inline / bylines |

---

## 🚀 Quick start

### 1. Run locally

```bash
git clone https://github.com/imswarnil/No-AI-Content.git nac && cd nac
npm install
cp .env.example .env      # fill in the values below
npm run dev               # → http://localhost:3000
```

### 2. Environment variables

| Variable | Required | What it is |
| --- | :---: | --- |
| `DATABASE_URL` | ✅ | Postgres connection string. Free at [neon.tech](https://neon.tech). Tables are auto‑created. |
| `ADMIN_TOKEN` | ✅ | A long random secret. Gates the `/dashboard` usage view. |
| `NEXT_PUBLIC_SITE_URL` | — | Your public URL, for SEO (canonical, sitemap, Open Graph, JSON‑LD). |

### 3. Deploy to Cloudflare Workers (free)

1. Create a Postgres database at [neon.tech](https://neon.tech) — tables are auto‑created on first use.
2. Set the secrets: `wrangler secret put DATABASE_URL` and `wrangler secret put ADMIN_TOKEN`.
3. Put `NEXT_PUBLIC_SITE_URL` in `.env`/`.dev.vars` — it's inlined at build time, not a secret.
4. **Deploy:** `npm run cf:deploy` (builds with OpenNext, then `wrangler deploy`). Attach your domain via a Worker Route or Custom Domain in `wrangler.jsonc`. Push to `main` and Cloudflare Workers Builds redeploys automatically.

---

## 🔌 Embed it

The shortest embed is one line, and it is on the homepage with a copy button:

```html
<script src="https://nac.imswarnil.com/widget.js" async></script>
```

To choose a style and add a name, a subject and a place, use the maker at `/badge`. It writes this:

```html
<script
  src="https://nac.imswarnil.com/widget.js"
  data-author="Jane Doe"
  data-message="Written by a human. AI is used only to refine ideas — never to generate."
  data-style="stamp"
  data-theme="light"
  data-region="India"
  data-category="Personal"
  async
></script>
```

### Widget options (`data-*`)

| Attribute | Default | Description |
| --- | --- | --- |
| `data-author` | — | Name curved onto the stamp (`BY …`). |
| `data-message` | *"Written by a human…"* | Text for the banner/compact styles. |
| `data-style` | `stamp` | Any of the nine styles above. |
| `data-theme` | `light` | `light` · `dark`. |
| `data-ink` | seal green | Any CSS color — e.g. `#1e3a8a` for classic notary navy. |
| `data-size` | `156` | Stamp width in px. |
| `data-region` / `data-category` | — | Powers the public browse filters. |
| `data-link` | `/browse` | Where the badge links when clicked. |

### The "What is this?" button

Every badge (except `compact`) renders a small **"What is this?"** control so your readers can
find out what the seal means without leaving your page unexplained.

It is deliberately **not** a second copy of the story. The button fires a cancelable
`nac:explain` event on `window`:

- **On nac.imswarnil.com** the page handles it and opens the drawn story in place.
- **Anywhere else** nothing handles it, so the widget opens the story on the NAC site
  (`/?story=1`) in a new tab.

That keeps the embed small — the whole widget is ~21 KB, dependency‑free, one file — and means
the explainer only has to be maintained in one place. If you want to handle it yourself:

```js
window.addEventListener("nac:explain", (e) => {
  e.preventDefault();     // the widget stands down
  openYourOwnExplainer(); // …and you take over
});
```

---

## ✅ What counts as human‑written

The rule of thumb: **if a reader deleted the AI's contribution, your post should still exist.**

| ✅ Allowed | 🚫 Disqualifies |
| --- | --- |
| Spelling & grammar fixes | Full articles generated from a prompt |
| Rephrasing your **own** sentences | AI writes, you lightly edit |
| Pressure‑testing your ideas | Auto‑generated SEO / listicles |
| Summarizing sources you verify | Ghost‑written by AI, published as yours |
| Translating your writing | No human idea behind it |

---

## 🗺️ Pages & API

| Route | What it does |
| --- | --- |
| `/` | The stamp and the line to copy, three steps, the nine styles, why it exists, the rules in short, questions, a one‑question poll. "What is this?" opens the drawn story. |
| `/badge` | The badge maker: choose a style, make it yours, copy the code, paste it. The real badge stays in view. |
| `/browse` | Public roll of human‑written sites — search, tags for subject and place with counts, shown as a grid or a list. **Listings are live‑verified**: a site appears only while the widget is actually found on its homepage (re‑checked daily) or its badge pinged in the last 7 days — remove the widget and the listing disappears. |
| `/manifesto` | The long‑form "why this exists". |
| `/eligibility` | The allowed / not‑allowed checklist. |
| `/directory` | Permanent 301 → `/browse` (the page's old URL; old links still work). |
| `/dashboard` | Private operator view (token‑gated): domains, loads, activity. |
| `POST /api/track` | Records a domain‑only badge load (no cookies, no visitor data). |
| `POST /api/pulse` | The honest counters — page visits and the one‑question poll. |
| `GET /api/directory` | Public list of embedding sites. |
| `GET /api/sites` | Admin list (token‑gated). |

---

## 🏗️ Architecture

```mermaid
flowchart LR
    A["Author's site<br/>&lt;script widget.js&gt;"] -->|renders| B["Notary stamp<br/>+ nac:explain event"]
    A -->|"POST /api/track<br/>(domain only)"| C["Next.js on<br/>Cloudflare Workers"]
    C --> D[("Neon Postgres<br/>sites + metrics")]
    E["Operator /dashboard"] -->|"token"| C
    F["Readers /browse"] --> C
```

**Privacy model:** only the embedding **domain + timestamp + count** is stored. No IPs, no
cookies, no visitor tracking. Visit counts and poll votes are remembered by *your browser*
(`sessionStorage` / `localStorage`), never by us — the goal is a truthful vibe, not analytics
of people.

---

## 🧰 Built with

<div align="center">

[![Next.js](https://img.shields.io/badge/Next.js_14-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React_18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript_5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Neon Postgres](https://img.shields.io/badge/Neon_Postgres-00E599?style=for-the-badge&logo=postgresql&logoColor=black)](https://neon.tech/)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare_Workers-F38020?style=for-the-badge&logo=cloudflare&logoColor=white)](https://workers.cloudflare.com/)
[![CSS](https://img.shields.io/badge/Zero_dependency_CSS-157A45?style=for-the-badge&logo=css3&logoColor=white)](#-design)

</div>

| Tool | Where it's used |
| --- | --- |
| **Next.js 14** (App Router) + **React 18** + **TypeScript** | The site, the builder, and every API route |
| **Neon Postgres** (`@neondatabase/serverless`) | The `sites` and `metrics` tables — serverless‑friendly, no connection pool to babysit |
| **[Swarnil Design System](https://design.imswarnil.com)** (`app/system.css`, a copy) | Tokens, type, layout, parts, light and dark. No web font: the page uses the reader's own typeface |
| **`app/nac.css`** | What is NAC's own: the seal and its green, the first screen, the badge maker |
| **Vanilla JS widget** | `public/widget.js` — inline SVG, zero dependencies, ~21 KB |
| **Web Speech API** | The story player narrates itself — no service, no API key |
| **Cloudflare Workers** (via `@opennextjs/cloudflare`) | Hosting + deploys |

---

## 🎨 Design

The look is the [Swarnil Design System](https://design.imswarnil.com): seven greys, the reader's own
typeface, rows before boxes, one ink button in a view. NAC adds one thing to it, the seal, and the
seal's green is the only colour on a page.

```
app/system.css   a copy of the parts this site uses. Never edited by hand
app/nac.css      NAC's own, on the system's tokens. Outside any @layer, so it wins
```

To take a newer version of the system: `node scripts/sync-design.mjs <folder of the design system>`.

- **Light and dark** are one stylesheet. The page follows the reader's setting; the button in the bar
  puts `data-sw-theme` on `<html>` and remembers it.
- **Icons are code.** `app/components/icons.tsx` draws them in the colour of the words beside them.
- **Motion is small.** The three figures draw themselves once, when they are seen. With less motion
  asked for, or with no script, the finished drawing is simply there.

---

## 📁 Structure

```
app/
  page.tsx              # the first page
  badge/                # the badge maker
  browse/               # the public roll: search, tags, grid or list
  eligibility/          # the rules (the lists are in lib/rules.ts)
  manifesto/            # why it exists
  dashboard/            # the operator's view
  not-found.tsx
  api/{track,sites,directory,pulse}/route.ts
  layout.tsx            # SEO metadata, JSON-LD, the theme before first paint
  system.css            # copied from the design system
  nac.css               # NAC's own
  components/
    SiteHeader.tsx, SiteFooter.tsx
    Snippet.tsx         # the code window and its copy button
    WidgetPreview.tsx   # runs the real widget.js for a preview
    StoryButton.tsx, StoryCanvas.tsx   # the drawn story behind "What is this?"
    scenes.tsx, Figure.tsx             # the three figures on the first page
    Pulse.tsx, Share.tsx, icons.tsx
lib/                    # database, badge styles, rules, taxonomy
public/widget.js        # the embeddable stamp (self-contained)
scripts/sync-design.mjs # copies the design system's parts
docs/                   # README assets
```

See [`my-learning.md`](./my-learning.md) for the honest write‑up of what building this taught
me — from "a website is just files answering requests" to why verification had to become a
declaration instead of a verdict.

---

## 🧭 Roadmap

- [ ] Dynamic Open Graph share image (the stamp, per author)
- [ ] Signed / tamper‑evident stamps + a public `/verify` page
- [ ] Author accounts & API keys (verified badges)
- [ ] Email/webhook alerts when a new site embeds
- [ ] `stamp.svg` / `stamp.png` image endpoint (for Substack/Medium, which block `<script>`)

## 🤝 Contributing

PRs welcome. Open an issue to discuss substantial changes first. Run `npm run build` before
submitting.

## 📄 License

[MIT](./LICENSE) © Swarnil Singhai. `app/system.css` is a copy of the Swarnil Design System and keeps its own
licence: for another look, replace it and keep the class names, or write your own.

<div align="center"><sub>Built for humans who still write by hand.</sub></div>
