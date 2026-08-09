# Hey Mr Smile — Website

A production-ready marketing site for **Hey Mr Smile**, a fictional creative
studio brand. Built with Next.js (App Router), TypeScript, Tailwind CSS,
Framer Motion, React Hook Form and Zod.

The visual language (editorial serif type, generous whitespace,
asymmetrical portfolio grid, masked hover states, full-screen mobile nav,
large editorial footer) is an original interpretation inspired by the
creative-portfolio genre — all copy, imagery, branding and code are original
to this project.

## Installation

```bash
npm ci
```

Requires Node.js 20+.

Use `npm install` only when intentionally changing dependencies. For a clean
checkout or CI, `npm ci` reproduces the exact versions in `package-lock.json`.

## Development commands

```bash
npm run dev      # start the dev server at http://localhost:3000
npm run lint     # run ESLint
npm run typecheck # type-check
npm run check    # run lint and type-check together
```

## Production build

```bash
npm run build
npm run start    # serve the production build locally
```

`npm run build` statically generates every route, including all `/work/[slug]`,
`/prints/[id]` and `/journal/[slug]` pages, `sitemap.xml`, `robots.txt`, the web
manifest and a generated Open Graph image.

## GitHub workflow

The repository includes a GitHub Actions workflow at
`.github/workflows/ci.yml`. Every pull request and push to `main` installs the
locked dependencies, runs lint and type-checking, and verifies a production
build.

Before the first push from a new computer, authenticate GitHub and confirm the
remote:

```bash
gh auth login
git remote -v
git push -u origin main
```

Local secrets belong in `.env.local`, which is ignored by Git. Copy
`.env.example` when an external email provider is connected, and never commit
real API keys.

## Editing content

**The main brand and editorial content lives in one file:**
[`src/data/site-content.ts`](src/data/site-content.ts).

That includes:

- Company info (name, email, location, social links)
- Navigation
- Services, values, process steps, client list
- All portfolio projects (`projects`) — title, category, year, client,
  services, images, case-study copy
- All journal entries (`journalEntries`) — title, date, category, excerpt,
  body blocks (paragraphs, quotes, images)
- Contact section copy, project-type/budget options
- Footer copy

Update this file to rebrand, add a project, publish a journal entry, or
change any copy — no need to touch component code. Pages under `src/app`
read from this file and render automatically (project/journal detail pages
use `generateStaticParams` from the arrays in `site-content.ts`, so adding a
new entry automatically creates its route).

Fine art print content lives separately in
[`src/data/prints-content.ts`](src/data/prints-content.ts). This file contains
the print catalog, filter taxonomy, availability metadata and future commerce
options. Adding a print automatically creates its `/prints/[id]` route.

## Replacing images

All imagery ships as placeholders from [Lorem Picsum](https://picsum.photos)
(deterministic, seeded, Unsplash-sourced — safe to ship, but not final
brand photography).

To replace an image:

1. Put your real image in `public/images/` (create the folder).
2. In `src/data/site-content.ts`, replace the relevant `placeholderImage(...)`
   call — or the object it returns — with:
   ```ts
   { src: "/images/your-file.jpg", alt: "Descriptive alt text", width: 1600, height: 1067 }
   ```
   Keep `width`/`height` accurate (or matching the real file's aspect ratio)
   since they drive `next/image`'s layout sizing.
3. The About page founder photo and the generated Open Graph image
   (`src/app/opengraph-image.tsx`) are defined separately — see the
   `founderImage` constant in `src/app/about/page.tsx` and the OG image file.

The logomark (`src/components/SmileMark.tsx`) is an original placeholder SVG
— swap its contents for a final logo when one is ready, keeping the same
`viewBox`/props so existing usages keep working. The wordmark lockup lives in
`src/components/Logo.tsx`.

## Contact form integration

The contact form (`src/components/ContactForm.tsx`) posts to
`src/app/api/contact/route.ts`, which currently **validates the payload and
logs it to the server console** — a working dev-mode handler with no
external dependencies.

To send real emails, edit `src/app/api/contact/route.ts` and replace the
`console.log` block with a call to your email provider, e.g. with
[Resend](https://resend.com):

```ts
import { Resend } from "resend";
const resend = new Resend(process.env.RESEND_API_KEY);

await resend.emails.send({
  from: "Hey Mr Smile <hello@heymrsmile.com>",
  to: "hello@heymrsmile.com",
  replyTo: data.email,
  subject: `New project inquiry from ${data.name}`,
  text: JSON.stringify(data, null, 2),
});
```

The same pattern applies to the newsletter form
(`src/components/NewsletterForm.tsx`), which currently just simulates a
network request — wire its `handleSubmit` up to your ESP (Mailchimp, Resend
Audiences, ConvertKit, etc.).

Both forms already include honeypot spam protection, Zod validation, and
accessible loading/success/error states.

## Project structure

```
src/
  app/                 routes (App Router)
    work/[slug]/       project detail pages
    prints/[id]/       filterable print catalog and print detail pages
    journal/[slug]/    article pages
    api/contact/       contact form submission handler
    sitemap.ts, robots.ts, manifest.ts, opengraph-image.tsx
  components/          reusable UI (Header, Footer, ProjectGrid, ContactForm, ...)
  data/site-content.ts single source of truth for all copy/content
  data/prints-content.ts print catalog, taxonomy and commerce placeholders
  lib/                 motion presets, validation schema, small utilities
```

## Known placeholders to replace before launch

- All photography (Lorem Picsum placeholders, clearly seeded/deterministic)
- Logomark SVG (`src/components/SmileMark.tsx`)
- Company details in `site-content.ts` (email, phone, address, social URLs
  are illustrative)
- `seoDefaults.siteUrl` in `site-content.ts` (currently
  `https://www.heymrsmile.com`) — update to the real production domain,
  which also feeds `sitemap.ts`, `robots.ts` and metadata
- Contact form / newsletter form backend integration (see above)
- Selected clients list on the About page is illustrative

## Accessibility & performance notes

- Skip-to-content link, semantic landmarks, keyboard-accessible nav and
  mobile menu (focus trap, Escape to close, body scroll lock)
- All motion respects `prefers-reduced-motion`
- Native smooth scrolling is enabled only when reduced motion is not requested
- The mobile menu and project lightbox are loaded only when first opened
- Images use `next/image` with explicit dimensions to avoid layout shift
