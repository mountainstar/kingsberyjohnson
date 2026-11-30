# Kingsbery Johnson — Squarespace cutover

Launch the modern developer template on a **new site in the same Squarespace account**, then point `kingsberyjohnson.com` at that site.

This pack is the runbook. Do the docs in order. Do not move the domain until the form-email test and the QA checklist both pass.

## Decisions already made

| Topic | Decision |
| --- | --- |
| Destination | New Squarespace site, same account as the live site |
| Go-live action | Move the custom domain from the old site to the new site |
| Contact email | Squarespace Form Block notifications only. This is not a mailbox migration. |
| Analytics | Copy tracking onto the new site before the domain moves. Built-in Squarespace history stays on the old site. |
| Rollback | Leave the old site published and domain-less for at least several days. Do not delete it on launch day. |
| Mail DNS | Do not change MX records. Firm inboxes must keep working. |

## Order of work

1. [Preflight inventory](01-preflight-inventory.md) — capture analytics, form settings, DNS, and redirects from the **old** site.
2. [Build the new site](02-build-new-site.md) — upload this template and create the required pages.
3. [Copy analytics](03-analytics.md) — paste Code Injection and reconnect GA4 / GTM / pixels.
4. [Test form email](04-form-email-test.md) — on the new site’s `*.squarespace.com` URL, before the domain moves.
5. [QA](05-qa-checklist.md) — routes, mobile, background, redirects.
6. [Domain flip](06-domain-flip.md) — move the domain. Leave MX alone.
7. [Rollback](07-rollback.md) — only if the live domain fails.
8. [Post-launch](08-post-launch.md) — same day and next day.
9. [URL map](url-map-and-redirects.md) — slugs this template actually serves, and the old URLs that will 404 without a redirect.

[Launch-day checklist](launch-day-checklist.md) is the short version for the window itself.

## What does not carry over to a new site

A new Squarespace site has a new site ID. These stay on the old site unless you copy them:

- Code Injection, GA4, GTM, Meta, and any other pixels
- Form Block settings, notification addresses, and the submissions inbox
- URL mappings
- The connected domain and its SSL certificate
- Squarespace’s own historical analytics charts

External GA4 / GTM keeps one continuous property if you reuse the same IDs. Squarespace Analytics on the new site starts at zero. That is expected.

## What this repo is

Developer template only. Upload it with Developer Mode on the **new** site. It does not replace the old site until you move the domain.

| Piece | Role |
| --- | --- |
| `template.conf` | Template name, stylesheets, `siteNav` |
| `site.region` | Full page shell. Page copy for Home, Who, What, profiles, practice pages, and Contact lives here. |
| `scripts/site.js` | Shows one section based on the URL path |
| `styles/` | Layout. `sqs-integration.less` is the layer that has to stay |
| `assets/` | Logo, background, attorney photos |

`{squarespace-headers}` and `{squarespace-footers}` are already in `site.region`. Leave them there so Squarespace can inject analytics.

Contact is the only page that should show a Form Block. The block is placed in the Contact page’s main content area. The template prints that content inside `.wa-contact-form-slot`. Any other URL that is not in the route table falls through to the plain CMS region, which is how `/blog` can still render.

## Local references (not uploadable as the live template)

| Folder | What it is |
| --- | --- |
| This repo | Template to upload |
| `~/Desktop/kingsberyjohnson-old-clone` | Static content backup of the current live site, including the old URL map |
| `~/Desktop/kingsberyjohnson-classic-template` | Separate classic-design template. Do not upload this one for this launch. |

## Still open before launch day

Fill these in during preflight. They are not in the repo.

- Header and Footer Code Injection from the old site
- GA4 measurement ID and GTM container ID, if used
- Form notification address, fields, and autoresponder
- Where DNS is hosted, and a screenshot of the current MX records
- Whether `/blog` posts must stay online
- Where `/businesslaw` should go (see the URL map)
