# Editing the BBF website

This is the website of the Bozcaada Bağcılık Fonu (BBF), a place-based initiative for the viticulture heritage of Bozcaada. The content is in Turkish, plus one English page for funders. It is plain HTML with no build step: GitHub Pages publishes the `main` branch as it is (`.nojekyll` keeps Jekyll out).

## Files

- `index.html` Ana Sayfa
- `surec.html` Süreç (timeline and team)
- `rapor.html` Rapor
- `guncel.html` Güncel (milestone posts)
- `en.html` English summary for funders
- `assets/site.css` all styles, shared by every page
- `assets/site.js` the report form (see below)
- `assets/fonts/` Zilla Slab and Archivo, self-hosted woff2 (latin and latin-ext, which carries the Turkish letters)
- `bbf-rapor.pdf` the report *Bozcaada Bağcılık Geçiş Stratejisi 2026–2036*, compressed for the web (about 5 MB, 47 PDF pages of spreads = 92 printed pages). Keep this path: printed material points to `/bbf-rapor.pdf`.
- `img/` photos; `img/cizim/` illustrations taken from the report; `img/rapor-kapak.webp` the report cover; `img/og.jpg` the link-preview image
- `BENIOKU.md` short guide for the team, in Turkish

## Design

The look comes from the report: Zilla Slab for headings, Archivo for text, and the report's colour fields and illustrations. The layout follows culturefinancestandard.com: white pages, outlined pills, rounded cards with a thin black line.

- Colours are tokens under `:root` in `assets/site.css`: `--sky` (cover), `--royal`, `--pink`, `--sage`, `--leaf`, `--plum`, `--sand`, `--sun`, `--ink`, `--soft`. Colour fields are the classes `band-sky`, `band-pink`, `band-sage`, `band-sand`, `band-plum`, `band-royal`.
- Building blocks: `.cover` (the homepage and EN hero, with the headline lines ruled like the report cover), `.pills`/`.pill`, `.btn` (`.solid`, `.white`, `.light`), `.split`, `.rows` (numbered rows), `.cards`/`.card`, `.steps`, `.timeline`, `.team`, `.news`, `.report` with `.doc`, `.head` for inner page heads, `.with-art` + `.edge-art` for an illustration that bleeds off the right edge, `.grounded` for an illustration standing on the bottom of its colour field.
- The illustrations are by the report's designer. Use them only on this site unless the designer agrees otherwise. Do not use the illustration of hands toasting with wine glasses.
- Header, footer and the report dialog are repeated in every page. A change to one goes into all five.
- Internal links are root-relative and extensionless (`/surec`, `/rapor`). GitHub Pages serves `surec.html` at `/surec`. Never hardcode a domain in links. The one exception is `og:image`, which must be absolute: when the site moves to its own domain, update `og:image` in all five pages.

## The report form

Every link to the report carries `data-rapor="<where>"`. With JavaScript on, clicking one opens a short form (email, organisation, news opt-in); the answers go to the Google Form "BBF rapor formu" in murat@3dots.ooo's Drive, which writes them to the Google Sheet "BBF rapor formu · yanıtlar". The `data-rapor` value is stored as "Kaynak", so the sheet shows which button people used. The visitor then reads or downloads the PDF, and the browser remembers them, so they are not asked again. Without JavaScript the links open the PDF directly. The PDF address stays public on purpose, because of the printed material.

The form address and field ids are at the top of `assets/site.js`. If the Google Form is rebuilt, read the new ids from the form's public page (`FB_PUBLIC_LOAD_DATA_`) and update them there.

## Content rules

- The site talks about viticulture, heritage, land and production. No wine promotion and no commercial content for wineries.
- Names, titles, logos and credits of people or institutions go live only after they have confirmed them.
- Güncel is the milestone record: newest post first, each post leading on from the one before it.
- Photos: resize to about 1600 px wide, save as JPEG at quality 82 or so, strip EXIF and GPS data, and write Turkish alt text. Workshop photos and video are credited "Fotoğraf ve video: Deniz Ermiş".
- The interim contact email on every page is cagil@3dots.ooo.

## Open items (marked TODO in the pages)

- `surec.html`: a slot for the municipality and cooperative logos, pending their approval.
- `rapor.html`: the suggested citation still needs confirming.
