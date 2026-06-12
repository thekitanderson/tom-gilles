# Tom Gilles — Rad Assemblies

One-page personal-brand site for **Tom Gilles**, school-assembly speaker & evangelist
(program: **Rad Assemblies** — *Realizing Audacious Dreams*). Astro + Tailwind, static,
deploys to Vercel. Production domain: `radassemblies.com`.

## Stack

- [Astro](https://astro.build) (static output) + `@astrojs/tailwind` (Tailwind v3)
- No backend. Booking form posts to a third-party endpoint (or falls back to `mailto:`).

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
npm run preview  # serve the built dist/
```

## Editing copy — one file

**All** brand strings, taglines, bio, testimonials, SEO, and contact live in
`src/data/site.ts`. Components read from it only — edit copy there and rebuild.
Nothing user-facing is hard-coded in a component.

## Booking form

Static sites can't send email themselves. The form in `src/components/Booking.astro`
supports two free providers, configured in `src/data/site.ts` under `brand.form`:

```ts
form: {
  provider: 'web3forms',     // or 'formspree'
  key: '<your-access-key>',  // Web3Forms access key, or Formspree form id
}
```

- **Web3Forms** (recommended, no account needed): get a free access key at
  https://web3forms.com — set `provider:'web3forms'`, paste the key. Submissions are
  emailed to the address tied to the key. Point that key at `wordbigbird@hotmail.com`.
- **Formspree**: create a form, set `provider:'formspree'`, paste the form id.

**Until a key is set**, the form is *not broken* — submitting opens the visitor's email
app pre-addressed to `wordbigbird@hotmail.com` with their details filled in. Swap to a
real key when ready; no code change beyond `site.ts`.

## Media

All images/video are SEO-named in `public/media/`. The hero uses a short muted video
loop (`…hero-loop.mp4` + `.webm`) over a poster still. To drop in a new hero video,
replace those files (keep the names) or update `hero.video` / `hero.poster` in `site.ts`.

## SEO — dual-entity

Title, meta, and Open Graph lead with **Tom Gilles** while carrying **Rad Assemblies**
(`og:site_name`). `src/layouts/Base.astro` emits linked JSON-LD: a `Person` (Tom Gilles)
and an `Organization` (Rad Assemblies) cross-referenced via `worksFor` / `brand` /
`founder`, so both the name and the program resolve to this site.

## Deploy (Vercel)

Framework preset **Astro** auto-detects. Build command `npm run build`, output `dist/`.
Auto-deploys from `main`. Add `radassemblies.com` as a custom domain when DNS is ready.
