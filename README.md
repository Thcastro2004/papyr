# Papyr

Discovery platform for academic papers, preprints, and technical white papers—one place to find what’s new, skim context, and dig into the originals. Positioning is a **research discovery feed** (Hacker News–shaped, paper-first), not a replacement for arXiv, Scholar, or journal sites: it sits on top of them for **freshness, browseability, and discussion**.

**Owner:** Thomas Cottereau

---

## Product (short)

- **Problem:** Important work is easy to miss unless you already follow the right venues, people, or feeds; mainstream and social surfaces bias popularity and familiarity over breadth.
- **Promise:** Make research easier to **discover**, **follow**, and **discuss** without replacing depth—summaries and tags open the door; the paper stays central.

Initial domain is **technology and computer science** (AI/ML, systems, security, HCI, etc.), with a long-term path toward broader science.

Full product definition, personas, flows, and feature notes live in **[`docs/specs.md`](docs/specs.md)**.

---

## Roadmap

Version goals at a glance:

| Version | Focus |
|--------|--------|
| **MVP** | Prove the loop: automated paper intake, simple auth, voting, core tabs (newest / trending / explore / search), CS/tech only |
| **V1** | Richer discovery: follow graph, saves & folders, community submissions (separate from main feed), map/geo exploration |
| **V2** | More disciplines + optional paid weekly recaps / newsletter |
| **V3** | Stronger community & creator-facing features |
| **V4** | Exploratory: publishing / journal-like direction |

Details, success criteria, and scope per release: **[`docs/roadmap-versions.md`](docs/roadmap-versions.md)**.

---

## Stack

- **Framework:** [Next.js](https://nextjs.org/) 16 (App Router)
- **UI:** React 19, TypeScript, Tailwind CSS 4
- **Backend / data:** [Supabase](https://supabase.com/) (`@supabase/supabase-js`, `@supabase/ssr`)

---

## Local development

1. Clone the repo and install dependencies:

   ```bash
   npm install
   ```

2. Environment: copy **`.env.example`** to **`.env.local`** and set:

   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`

   (Add any other secrets your setup needs; don’t commit `.env.local`.)

3. Run the dev server:

   ```bash
   npm run dev
   ```

4. **Scripts**

   | Command | Purpose |
   |---------|--------|
   | `npm run dev` | Next.js dev server |
   | `npm run build` | Production build |
   | `npm run start` | Start production server |
   | `npm run lint` | ESLint |

---

## Docs

| Doc | Contents |
|-----|----------|
| [`docs/specs.md`](docs/specs.md) | Vision, users, MVP scope, features, open questions |
| [`docs/roadmap-versions.md`](docs/roadmap-versions.md) | MVP → V4 milestones and priorities |

---

## Status

Early build; specs and roadmap are the source of truth for what ships when. Implementation may lag or differ slightly from the written MVP until the first public cut.
