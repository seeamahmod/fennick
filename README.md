# Fennick

Website for Fennick, a concept business account for UK freelancers and sole traders, built from the Fennick Figma design. Fennick is not a real bank.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS v4 · GSAP ScrollTrigger · Lenis smooth scroll · Nucleo icons · pre-rendered HTML

## Motion

- Hero photos open like an accordion, and each one shows what the account just did for that person
- Tax pot card takes a payment on scroll: the amount drops in, the bar fills and the balance rolls up
- Digits roll to each new figure in the tax calculator, pricing and invoice builder
- `/tax-pot`: a payment arrives in one piece, then the tax share breaks off into its pot
- `/expenses`: a scan line reads the receipt before it is filed
- Feature cards stack while scrolling, and photo parallax speeds come from the Figma layer names
- When `prefers-reduced-motion` is set, all of this is turned off

## Pages

`/` · `/business-account` · `/invoicing` · `/tax-pot` · `/expenses` · `/pricing` · `/tax-calculator` · `/stories` · `/stories/:slug` · `/guides` · `/guides/:slug` · `/security` · `/help` · `/about` · `/careers` · `/press` · `/contact` · `/status` · `/complaints` · `/download` · `/open-account` · `/log-in` · `/privacy` · `/terms` · `/cookies` · `/accessibility`

Tax rates live in `src/data/tax-rates.ts` with their GOV.UK sources.

## Scripts

```bash
npm install
npm run dev        # http://localhost:5212
npm run build      # type check, build, pre-render every page
npm run check:tax  # tax calculator against hand-worked cases
```

Set `SITE_URL` when building to get absolute links in the sitemap and share tags.

## License

MIT © 2026 Seeam Ahmod
