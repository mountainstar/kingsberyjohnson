# URL map and redirects

`scripts/site.js` only unhides a designed section for the slugs below. Create those Squarespace pages even though the copy is already in `site.region`.

## Designed routes

| Page | Slug this template serves | Aliases the script already accepts |
| --- | --- | --- |
| Home | `/` | `/welcome` |
| Who we are | `/who` | `/who-we-are` |
| What we do | `/what` | `/what-we-do` |
| Contact | `/contact` | `/contact-us` |
| Eric V. Love | `/love` | |
| Jonathan A. Lehmann | `/lehman` | |
| Abby C. Boyd | `/boyd` | |
| Walter W. Kingsbery | `/kingsber` | |
| Maia Labrie | `/labrie` | |
| Rachael Wiggins | `/wiggins` | |
| Estate planning | `/estateplanning` | |
| Probate and trust | `/estateprobatetrust` | |

## Old live URLs that do not match

From the content backup of https://www.kingsberyjohnson.com/ (`~/Desktop/kingsberyjohnson-old-clone`):

| Old URL | New behavior if you do nothing | What to add on the new site |
| --- | --- | --- |
| `/lehmann` | 404 or empty CMS page | 301 to `/lehman` |
| `/kingsbery` | 404 or empty CMS page | 301 to `/kingsber` |
| `/businesslaw` | CMS fallback, empty unless you build a page | **Decide before launch.** Recommended: 301 to `/what`, unless the firm still wants a business-law page. The new nav does not link to it. |
| `/blog` | CMS fallback | Keep the blog collection at `/blog` if posts should remain. The template will show Squarespace’s main content, not a custom blog layout. |
| `/labrie`, `/wiggins` | New pages | No redirect. They were not on the live site. |

Squarespace URL mappings (Settings → SEO → URL Mappings), one per line, using Squarespace’s mapping syntax:

```
/lehmann -> /lehman 301
/kingsbery -> /kingsber 301
/businesslaw -> /what 301
```

Drop the `/businesslaw` line if you are keeping that page instead.

Also paste every mapping you wrote down from the old site. Mappings do not copy with the domain.

## Pages that are not in the new design

The current live nav includes a blog and a business-law page. This template’s header does not. Old links still matter:

- Keep `/blog` as a real collection if any post is still indexed or linked.
- Do not leave `/businesslaw` as a blank URL. Redirect it or put the old copy into a CMS page at that slug.

Any other old URL (a retired attorney, a campaign landing page) should be copied from the old site’s URL mapping list during preflight. If you find one that 404s on the new site, add a 301 the same day. Do not wait for a recrawl.
