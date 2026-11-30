# 02 — Build the new site

Do this while the custom domain still points at the **old** site. The new site is only reached through its `https://<name>.squarespace.com` URL until the domain flip.

## Create the site

1. In the same Squarespace account, create a new site (or open the one already started).
2. Turn on Developer Mode for **that** site.
3. Upload this repository as the template: `template.conf`, `site.region`, `collections/`, `blocks/`, `styles/`, `scripts/site.js`, `assets/`.
4. Publish the site so the `*.squarespace.com` URL loads. Do not connect `kingsberyjohnson.com` yet.

Confirm these files actually made it up. Missing images are the usual failure.

- `assets/kingsbery-johnson/IMG_2427.jpeg` — page background
- `assets/kingsbery-johnson/KJL-logo.png` and `KJL-logo.svg`
- `assets/kingsbery-johnson/atty-group.jpg`
- Attorney photos and thumbs under `assets/attorneys/`

## How routing works

`scripts/site.js` reads `window.location.pathname` and unhides one section. Squarespace still needs a real page at each slug. An empty page is enough for the designed routes, because the copy is in `site.region`. The Contact page is the exception: it needs a Form Block.

If a URL is not in the table below, the template hides the designed sections and shows `{squarespace.main-content}` in `.cms-main-content`. That is the path for the blog and for any old page you keep as CMS content.

## Pages to create

Create each page with the slug in the **New slug** column. Page titles can be the human names. Navigation in the template is hardcoded, so the Squarespace nav block is not what visitors see.

| Page | New slug | Also accepted by the script | What to put in the page editor |
| --- | --- | --- | --- |
| Home | `/` | `/welcome` | Leave main content empty. Hero and home sections come from the template. |
| Who we are | `/who` | `/who-we-are` | Empty |
| What we do | `/what` | `/what-we-do` | Empty |
| Contact | `/contact` | `/contact-us` | One Form Block. See below. |
| Eric V. Love | `/love` | | Empty |
| Jonathan A. Lehmann | `/lehman` | | Empty. Live site today is `/lehmann`. Add a redirect. |
| Abby C. Boyd | `/boyd` | | Empty |
| Walter W. Kingsbery | `/kingsber` | | Empty. Live site today is `/kingsbery`. Add a redirect. |
| Maia Labrie | `/labrie` | | Empty. Not on the current live site. |
| Rachael Wiggins | `/wiggins` | | Empty. Not on the current live site. |
| Estate planning | `/estateplanning` | | Empty |
| Probate and trust | `/estateprobatetrust` | | Empty |
| Blog | `/blog` | | Keep the existing blog collection if posts must survive. Content renders in the CMS fallback, not in a designed section. Check it visually. |
| Business law | `/businesslaw` | | Not in the new nav. Decide in the URL map before launch: keep it as a CMS page, or redirect it. |

Set the homepage to the Home page. Page slugs must match exactly, including the shortened `/lehman` and `/kingsber`. Squarespace will 404 a slug the template expects, and the template will show a blank designed section if you only create the old longer slug.

## Contact Form Block

On the Contact page only:

1. Add one Squarespace Form Block in the page body.
2. Set the notification address to the address recorded in the inventory.
3. Match fields, required flags, autoresponder, and success text to the old form.
4. Do not add a second form on Home or in the footer. The template also prints `{squarespace.main-content}` in a hidden fallback region. On `/contact`, that fallback is hidden by script. QA must confirm visitors see **one** form.

There is no form endpoint in this repo. If the Form Block is missing, the contact page shows the address and map only, and nothing is emailed.

## Site settings to copy by hand

- Site title: Kingsbery, Johnson & Love (match the live title)
- Favicon can stay the template logo, or upload the live favicon if it differs
- SEO title and description from the inventory
- Social sharing image from the inventory
- Business information / local phone if Squarespace SEO fields are filled in on the old site
- Announce bar, cookie banner, or checkout settings — copy only if the old site uses them

## Do not do yet

- Do not connect the custom domain.
- Do not cancel the old site.
- Do not edit MX or other mail DNS.
- Do not “clean up” Code Injection during the build. Copy it verbatim in the next doc.
