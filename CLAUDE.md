# Kingsbery Johnson — Squarespace template

Custom Squarespace developer-platform template for the Kingsbery Johnson law firm site. This is the main repo for the site.

## Layout

- `template.conf` — template manifest; it lists stylesheets in load order. Add a new `.less` file there or it won't load.
- `site.region` — the page shell (JSON-T)
- `blocks/` — partials (`site-navigation.block`)
- `collections/` — blog `.conf`, `.list`, `.item`
- `styles/` — LESS. Design tokens are in `tokens.less`.
- `scripts/site.js` — vanilla JS, no build step. Shows and hides page sections by URL path (home, who, what, contact, practice areas, attorney profiles by slug).
- `docs/cutover/` — runbook for launching the site on Squarespace and switching the domain (preflight, QA, redirects, rollback)

## How it ships

There is no local build or dev server here. Changes go live by pushing to the Squarespace template git remote, or through Squarespace's local dev server if set up. Preview in Squarespace before the domain flip.

## Related folders (do not edit for this site)

- `../kingsberyjohnsonlove2` — static HTML design source this template was ported from
- `~/Desktop/kingsberyjohnson-classic-template` — old classic template; never upload it for the modern launch
- `~/Desktop/kingsberyjohnson-old-clone`, `~/Desktop/kingsberyjohnson-old-site-backup` — archives of the old live site, for reference only

## Rules

- Attorney profile slugs in `site.js` (`love`, `lehman`, `boyd`, `kingsber`, …) must match the Squarespace page URLs. Check `docs/cutover/url-map-and-redirects.md` before renaming one.
- Respect `reduced-motion.less`; new animation needs a reduced-motion fallback.
