# 07 — Rollback

Use this if the live domain is on the new site and something in the stop list in [06-domain-flip.md](06-domain-flip.md) fails.

The old site is the rollback. It only works if you did not delete it, unpublish it, or overwrite its template.

## Steps

1. Disconnect `kingsberyjohnson.com` (and `www`) from the **new** site.
2. Connect that domain back to the **old** site, the same way it was attached in the inventory.
3. If you edited external DNS, put back the previous website A/CNAME records. Do not touch MX.
4. Wait for SSL on the old site again.
5. Confirm:
   - [ ] Homepage is the old design
   - [ ] `/contact` is the old form
   - [ ] A form submission arrives in the old site’s inbox and at the firm address
   - [ ] An outside email to the firm still arrives
   - [ ] `/lehmann` and `/kingsbery` work as they did before the flip

Time rolled back: _______________  Confirmed by: _______________

## After rollback

- Leave the new site published on its `*.squarespace.com` URL.
- Fix the failure there.
- Rerun the form test and QA before a second flip.
- Write down the failure in one line so the next attempt does not repeat it:

Failure: ________________________________________________________________

## What rollback does not undo

- Form submissions already stored on the new site stay there.
- GA4 hits already recorded stay in GA4.
- Any MX change you made by hand is not undone by moving the Squarespace domain. Restore those records from the inventory screenshot.
