# Launch-day checklist

Print this. The longer steps are in the numbered docs.

**Path:** new site, same Squarespace account, then point the domain. Form email is the Squarespace Form Block. Do not change MX.

## Before anyone touches the domain

- [ ] Inventory done: injection, GA4/GTM, form address, MX screenshot, old redirects ([01](01-preflight-inventory.md))
- [ ] Old site template downloaded or site duplicated
- [ ] New site published at `*.squarespace.com` with this template ([02](02-build-new-site.md))
- [ ] Pages exist for every designed slug, including `/lehman` and `/kingsber`
- [ ] Contact page has one Form Block to the firm inbox
- [ ] Code Injection pasted verbatim; Realtime or GTM sees the staging host ([03](03-analytics.md))
- [ ] URL mappings saved, including `/lehmann` → `/lehman` and `/kingsbery` → `/kingsber` ([url map](url-map-and-redirects.md))
- [ ] Form test received from `*.squarespace.com/contact` ([04](04-form-email-test.md))
- [ ] QA list passed ([05](05-qa-checklist.md))
- [ ] Old site still published

## Flip

- [ ] Disconnect the domain from the old site
- [ ] Connect apex and www to the new site ([06](06-domain-flip.md))
- [ ] External DNS: web records only, MX untouched
- [ ] SSL shows connected

## Live smoke

- [ ] Homepage is the new design
- [ ] `/contact` form emails the firm
- [ ] Analytics fires on `kingsberyjohnson.com`
- [ ] `/lehmann` and `/kingsbery` redirect
- [ ] Phone check: menu, background, no sideways scroll
- [ ] Outside email to the firm still arrives

## If smoke fails

- [ ] Put the domain back on the old site ([07](07-rollback.md))
- [ ] Confirm the old form still emails
- [ ] Leave the new site up on `*.squarespace.com`

## Do not

- [ ] Delete or unpublish the old site today
- [ ] Edit Code Injection “while you’re in there”
- [ ] Replace all DNS records with Squarespace defaults
