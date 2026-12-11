# AGENTS.md: repair shop website template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). Website for a phone and laptop repair shop with walk-in repairs, prices and refurbished devices. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` only with scroll-driven animation support and no reduced motion; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scene scripts use:
  - opening: `.op-stage` `.op-wm` `.op-second` `.op-stair__word`
  - diagnosis: `.dg-list` `.dg-band`
  - refurb: `.rf-pin` `.rf-track`
  - fleet: `.fl-board` `.fl-cursor` `.fl-track` `.fl-win` `.fl-bar`
  - reviews: `.rv-quote` `data-8b-split` `.rv-sel` `.w`
  - visit: `.vs-title` `.vs-w`
- Selectors the interactive parts use: `components/ui/NavBar.tsx` needs `.nav__bar` `.nav__menu` `.nav__toggle` `.nav__menu-close` in the CSS; `components/ui/LoopSection.tsx` looks for `.op-stage` and sets `data-loop` on the opening section; `components/ui/VisitForm.tsx` has fields `name` and `contact` (required) and the `.vs-status` line.
- The REFLOW wordmark on the first screen is not a font: each letter is a 5-column grid of rounded dashes in `components/sections/Opening.tsx` (`.op-wm__letter`, `.op-wm__row`, `<i style={{ gridColumn: ... }}>`). For another name, redraw the letters in the same way, or replace the block with text.
- The time bars on the price wall (`--m`, minutes) and the pickup windows (`--a` and `--b`, hours) are sized from those numbers: update them together with the visible times.
- Colours and fonts are variables in the tokens file in `styles/`: `--color-1` #0e0e0e (near-black grained sections), `--color-2` #f5f5f5 (off-white sections, headings), `--color-3` #d0d0d0 (text on dark, wordmark), `--color-4` #8e8e8e (muted text on dark), `--color-5` #575757 (muted text on light), `--color-6` #0000ff (electric blue highlights), `--color-7` #1b1b1b (hairlines on dark), `--color-8` #e2e2e2 (hairlines, form panel); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form): real value in, attribute out; no value, remove it (no image: drop `og:image`, set `twitter:card` to `summary`).
- Book a repair buttons in the nav, the first screen and the footer: now `#visit`; owner's target: your booking page, or keep `#visit` if the form on the page is connected.
- Reserve links on the five refurbished devices: now `#visit`; owner's target: each device's product or checkout page in your shop.
- Request a box button in the repair-by-post section: now `#visit`; owner's target: your mail-in request form or booking page.
- Open an account button in the business section: now `mailto:fleet@reflow.example`; owner's target: your business-accounts email or sign-up form.
- The booking form in `components/ui/VisitForm.tsx` (fields `name`, `contact`, `device`, `model`, `fault`, `when`) sends nothing: in `submit()` post `new FormData(form)` to the owner's service (Formspree or similar) before the reset, or delete the form.
- The name Reflow (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (11, Unsplash: opening 3, bench 1, parts 1, refurb 5, visit 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Address and area: "23 Tib Street, Northern Quarter, Manchester M4 1LX" in full in `Visit`, in shorter forms in the nav menu, opening bar and footer, and "on Tib Street" (opening paragraph, bench caption, meta description); directions "Four minutes from the Market Street tram stop. Bike rack outside the window." (visit). The street is real; the shop and the number are invented.
- Phone 0161 000 0000 and emails bench@reflow.example, fleet@reflow.example (replaced placeholders: the phone in the nav menu, opening bar, refurb note, visit and footer; fleet@ on the Open an account button).
- Hours: "Mon-Sat 09:00-19:00", "Walk-ins until 18:00", "Sunday closed", "Walk-ins welcome" (nav, opening bar, visit, footer, booking form option "Today, walk-in").
- "Since 2014" (opening paragraph) and the company "Reflow Repair Ltd · Registered in England" (footer).
- Service promises: a free fifteen-minute diagnosis, twelve checks, a fixed price before work starts, most screens and batteries back "within the hour", the bench in the shop window with a magnifier camera, nothing goes to a back room (opening, diagnosis, bench, meta description).
- The example diagnosis: battery at 71%, "Quote £129, ready in 50 minutes" (diagnosis).
- Every price and time on the price wall: phones £89, £49, £45, £69, £35; laptops £179, £99, £119, £59, £79; tablets and consoles £79, £35, £85; bench times 20 min to 3 h; the model ranges (iPhone 11-16, Pixel 6-9, Galaxy S21-S24, "since 2018", "since 2016" and so on); water damage and data recovery "from £59", "usually a day" (prices).
- Warranty: 12 months on repairs and refurbished devices, 6 months on Value parts, VAT included, "you pay the cheaper price" (prices, parts, refurb, faq, reviews, meta description).
- Parts grades and the iPhone 13 screen prices £189 / £129 / £89, "True Tone moved over by us" (parts).
- Refurbished stock: iPhone 11 Pro £329, MacBook Air 13" M2 £749, MacBook Pro 16" M1 Pro £1,190, iPhone Air £699, MacBook Pro 14" M2 Pro £1,050 with their specs and grades; "New stock lands every Thursday", devices held for two days (refurb).
- Business service: weekly pickup route Monday-Friday with the areas (Northern Quarter, Ancoats, Salford Quays, MediaCity, Spinningfields, Deansgate, Oxford Road universities, Didsbury, Stockport) and every time window, loan devices, monthly invoice, accounts from five devices (fleet).
- Repair by post: price range reply the same day, a padded box and prepaid label, a video call diagnosis, back "usually within three working days", free return postage on repairs over £60 (mailin).
- Reviews by Priya (Pixel 7), Tom (MacBook Pro 13") and Aisha (iPad Air) (reviews).
- FAQ answers: passcode handling, ultrasonic board cleaning with an answer within a day, what the warranty covers, buying broken devices (faq).
- Booking: "We will confirm your slot by text or email within the hour" (the success message in `components/ui/VisitForm.tsx`).

## Known limits
- The diagnosis checklist is held in place only on screens at least 1024 px wide and 760 px tall, with scroll-driven animations and motion allowed; on phones, tablets and shorter screens the band runs while the list scrolls past.
- Without scroll-driven animation support (Firefox today) or with reduced motion on, the diagnosis shows every result and the quote at once, the refurbished devices wrap as a grid instead of sliding sideways, and the business schedule shows all its windows without the moving cursor.
- Without JavaScript the phone menu button cannot open the overlay; the links stay reachable in the footer.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Reflow left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `primary` or `surface` #0e0e0e, `neutral` #f5f5f5, `secondary` or `on-surface` #d0d0d0, `muted-on-dark` #8e8e8e, `muted-on-light` #575757, `tertiary` #0000ff, `hairline-dark` #1b1b1b, `hairline-light` #e2e2e2. Fonts: `font-instrument-sans`, `font-tiktok-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Mailin.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`);
  - icon buttons: `.m-icon-btn` (inside: `.m-icon-btn__bar`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`);
  - panels and cards: `.m-surface`, `.m-surface-2`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
