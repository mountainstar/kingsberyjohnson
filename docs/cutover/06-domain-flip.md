# 06 — Domain flip

Do this in a short window, with someone who can read the firm inbox and someone who can undo the domain move.

## Gates

All of these are true before you start:

- [ ] [01-preflight-inventory.md](01-preflight-inventory.md) is filled in, including MX
- [ ] New site is published on its `*.squarespace.com` URL
- [ ] [03-analytics.md](03-analytics.md) checks passed
- [ ] [04-form-email-test.md](04-form-email-test.md) passed on `*.squarespace.com`
- [ ] [05-qa-checklist.md](05-qa-checklist.md) passed
- [ ] URL mappings from [url-map-and-redirects.md](url-map-and-redirects.md) are saved on the new site
- [ ] Old site is still published

## Move the domain

Same Squarespace account:

1. Note the current time and who is on the call.
2. On the **old** site, disconnect `kingsberyjohnson.com` (and `www` if it is attached there).
3. On the **new** site, connect the same domain. Squarespace’s in-account move is the right path when the domain is already in this account. Follow the prompts. Connect both the apex and `www` if both were on the old site.
4. Wait until the new site shows the domain as connected and SSL as active. This can take minutes. Do not delete or rebuild DNS while it is pending.

## If DNS is not hosted at Squarespace

Change only the records Squarespace shows for the **website** (usually the apex A records and the `www` CNAME).

Leave these exactly as they were in the inventory:

- MX
- SPF, DKIM, and DMARC TXT records
- Any mail-related CNAME (often `mail`, or a provider autodiscover record)
- Domain verification TXT records that are not the Squarespace website check

If Squarespace offers to “replace all DNS records,” refuse that and edit the web records only.

## Smoke test on the live domain

| Check | Pass |
| --- | --- |
| `https://kingsberyjohnson.com/` is the new template, not the old site | [ ] |
| `https://www.kingsberyjohnson.com/` matches the old www behavior | [ ] |
| Certificate is valid, no browser warning | [ ] |
| `/contact` shows one form | [ ] |
| New submission arrives at the firm inbox | [ ] |
| Private window: GA4 Realtime or GTM fires on the live host | [ ] |
| `/lehmann` and `/kingsbery` redirect | [ ] |
| Phone: header, menu, background, contact | [ ] |

Live form received by: _______________  Time: _______________

## Stop conditions

Move the domain back using [07-rollback.md](07-rollback.md) if any of these are true and you cannot fix them within the window:

- The live host still shows the old site after SSL is “connected,” or it shows an error / parking page
- The contact form does not email
- MX or a quick mail test fails (send a normal email to a firm address from an outside account, and reply)
- Analytics that were confirmed working on `*.squarespace.com` do not fire on the live host

Leave the old site in the account either way.
