# Marlow: a free Astro portfolio template

[![Marlow's home page: a large headline beside a stack of finished design work](https://www.nesdesign.co/img/templates/marlow-paper.webp)](https://marlow.nesdesign.co)

A work-first portfolio for an independent designer: large project covers, a case study page for each project and a design
board visitors can drag and zoom. Built with Astro 7. The build is static HTML, so you can host it anywhere.

**[Live demo](https://marlow.nesdesign.co)** · **[Marlow on Nes Design](https://www.nesdesign.co/templates/marlow)**

- Ten pages: home, work, four case studies, about, contact, privacy and a 404
- Three color presets (Paper, Ink, Clay), switched with one line
- All the words in one file, all the facts in another
- A contact form with a spam trap, and optional analytics
- `AGENTS.md` with the template's rules, for Claude Code, Codex and Cursor
- Respects reduced motion; fonts are self-hosted

## Start

You need Node 22.12 or newer and pnpm. Choose **Use this template** on GitHub, or clone the repository, then:

```bash
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # static site in dist/
```

## Make it yours

- `src/content/site.ts`: name, contact details, social links, colour preset.
- `src/content/copy.ts`: every sentence on the site.
- `src/content/copy.ts` `work.items`: your projects. Each one is a card on the home page and on /work and a case page at
  `/work/<slug>`. Pictures are file names (without `.webp`) in `src/assets/work/`: put yours there and write the name.
- The quotes, projects and numbers are examples: replace them before you go live.

Pages: home, `/work`, one case page per project (`/work/<slug>`), `/about`, `/contact`, `/privacy` and a 404.

## Contact form

One form, on `/contact`. It posts to Web3Forms (free) with the access key from `form.accessKey` in
`src/content/site.ts`: get a key at https://web3forms.com and paste it there. That one key is all the form needs.

- With a key the message is sent. The visitor sees the thank-you line only when the service confirms, and
  "Something went wrong. Please email us instead." when it does not (a refused key, no network).
- Without a key nothing is sent, and the form says so and gives your email address (`contact.off` in
  `src/content/copy.ts`). It never confirms something that did not happen.

The sender is `send()` in `src/scripts/page.ts`.

## Publish

Push the folder to your own GitHub repository and import it in Cloudflare Pages, Vercel or Netlify (build command
`pnpm build`, output `dist`). Set your address in `src/content/site.ts` (url) and `astro.config.mjs` (site).

## Changes

### 2.1.0 (2026-12-24)

- Marlow is open source under the MIT License.

### 2.0.1 (2026-10-02)

- The contact form shows its thank-you only after the form service confirms delivery. Until you add your form key it says it is not connected and gives your email; a failed send says so. What was typed stays.
- Sharper case covers on large and high-density screens.
- Prices are in USD.
- The header turns solid once you scroll, and the step and hero labels are easier to read.
- Phones: the menu button says whether it opens or closes.

### 2.0.0 (2026-10-02)

The reworked template.

## License

[MIT](LICENSE). Use it for your own site, for clients or as a starting point, commercial work included. Fonts and icons
keep their own licenses: see [CREDITS.md](CREDITS.md).

## More from Nes Design

[Halo](https://www.nesdesign.co/templates/halo) for creative studios, [Vigil](https://www.nesdesign.co/templates/vigil)
for AI agent services and [Muster](https://www.nesdesign.co/templates/muster), an admin dashboard, are free with an
account. [nesdesign.co](https://www.nesdesign.co) has more Astro templates, sections and components.
