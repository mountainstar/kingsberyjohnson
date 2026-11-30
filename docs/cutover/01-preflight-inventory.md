# 01 — Preflight inventory

Do this on the **old live site** before changing anything. Screenshot or paste every value into this doc (or a copy of it). The new site starts empty.

Owner: _______________  Date: _______________

## Analytics and code injection

Squarespace: Settings → Developer → Code Injection, and Settings → Developer → External API Keys / Marketing integrations, whichever the account actually uses.

| Item | Value | Copied to new site |
| --- | --- | --- |
| Header Code Injection (full text) | | [ ] |
| Footer Code Injection (full text) | | [ ] |
| Order Confirmation / Lock Page injection, if any | | [ ] |
| GA4 measurement ID (`G-…`) | | [ ] |
| GTM container ID (`GTM-…`) | | [ ] |
| Google Search Console verification | | [ ] |
| Meta / other pixels | | [ ] |
| Squarespace Marketing → Analytics connections | | [ ] |

Also note anything in the old template that is **not** in Code Injection (a script tag hardcoded in the old `site.region`). If Developer Mode is on, download that template and search it for `gtag`, `GTM-`, `fbq`, `analytics`.

## Contact form

Open the live Contact page in the editor and the Form Block settings.

| Item | Value |
| --- | --- |
| Notification email address(es) | |
| Storage (submissions inbox on/off) | |
| Fields, in order | |
| Required fields | |
| Autoresponder on/off | |
| Autoresponder subject and body | |
| CAPTCHA / spam setting | |
| Submit button label | |
| Success message | |

Send one test from the **old** site now and confirm the firm inbox still receives it. That is the rollback baseline.

Old-site test sent: [ ]  Received by: _______________  Time: _______________

## Domain and DNS

| Item | Value |
| --- | --- |
| Apex domain | kingsberyjohnson.com |
| `www` used? | |
| Domain registered at Squarespace, or elsewhere? | |
| DNS hosted at Squarespace, or elsewhere? | |
| Current SSL status | |
| Other connected domains or redirects | |

Record every MX, TXT (SPF, DKIM, DMARC), and any non-web record **before** the flip. The domain move must not replace these.

| Host | Type | Value | Keep unchanged |
| --- | --- | --- | --- |
| | MX | | [ ] |
| | TXT | | [ ] |
| | TXT | | [ ] |
| | | | [ ] |

If mail is Google Workspace or Microsoft 365, those MX rows are the ones you must not touch.

## URLs and SEO

| Item | Value |
| --- | --- |
| Existing URL mappings (Settings → SEO → URL Mappings) | |
| Homepage title / meta description | |
| Social sharing image | |
| Blog still in use? Last post date? | |
| `/businesslaw` still linked from anywhere important? | |

Use [url-map-and-redirects.md](url-map-and-redirects.md) for the slug diff. Copy every existing Squarespace redirect into the new site before go-live, then add the new ones in that doc.

## Backup

- [ ] Squarespace site duplication of the old site, if the plan allows a duplicate
- [ ] Developer Mode template download of the old site, zipped and stored outside this repo
- [ ] This inventory filled in
- [ ] `~/Desktop/kingsberyjohnson-old-clone` is still on disk (content backup only — it cannot be uploaded as the template)

Do not upload the new template onto the old live site. The new template goes on the new site only.
