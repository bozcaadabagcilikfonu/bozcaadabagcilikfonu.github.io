# Editing the BBF website

This is the website of the Bozcaada Bağcılık Fonu (BBF), a place-based initiative for the viticulture heritage of Bozcaada. The content is in Turkish, plus one English page for funders. It is plain HTML with no build step: GitHub Pages publishes the `main` branch as it is (`.nojekyll` keeps Jekyll out).

## Files

- `index.html` Ana Sayfa
- `surec.html` Süreç (timeline and team)
- `rapor.html` Rapor
- `guncel.html` Güncel (milestone posts)
- `en.html` English summary for funders
- `bbf-rapor.pdf` the Strateji ve Hazırlık Raporu. Keep this path: printed material points to `/bbf-rapor.pdf`.
- `img/` photos
- `BENIOKU.md` short guide for the team, in Turkish

## Conventions

- Styles live inline in each page's `<style>` block, identical in all five pages. The design tokens sit under `:root` at the top: `--paper`, `--paper-2`, `--ink`, `--bordo`, `--leaf`, `--muted`, `--line`, and the fonts `--display` (Archivo) and `--serif` (Source Serif 4). A design change goes into all five pages in the same way.
- Internal links are root-relative and extensionless (`/surec`, `/rapor`). GitHub Pages serves `surec.html` at `/surec`. Never hardcode a domain.
- Keep the signature elements: the hand-drawn vine in the hero with its draw-in animation, the vine dividers, the three-dot grape mark on lists (`.tri`), the `· CAPS ·` eyebrow labels, and the dark footer and report band.
- The site talks about viticulture, heritage, land and production. No wine promotion and no commercial content for wineries.
- Names, titles, logos and credits of people or institutions go live only after they have confirmed them.
- Güncel is the milestone record: newest post first, each post leading on from the one before it.
- Photos: resize to about 1600 px wide, save as JPEG at quality 82 or so, strip EXIF and GPS data, and write Turkish alt text. Workshop photos and video are credited "Fotoğraf ve video: Deniz Ermiş".
- The interim contact email on every page is cagil@3dots.ooo.

## Open items (marked TODO in the pages)

- Homepage: the "Bozcaada bağları" photo placeholder is waiting for a real vineyard photo. Add an `og:image` once there is one.
- `surec.html`: a slot for the municipality and cooperative logos, pending their approval.
- `rapor.html`: the suggested citation still needs confirming.
