# 04 — Form email test

This is a launch gate. Do not move the domain until a firm inbox has received a submission from the **new** site.

Test URL: `https://<new-site>.squarespace.com/contact`

The custom domain should still open the old site during this test.

## Setup check

- [ ] `/contact` shows the address, the map, and one form.
- [ ] The form is the Squarespace Form Block, not a static HTML form from the template.
- [ ] Notification address matches the inventory.
- [ ] Fields match the old form closely enough that the firm will recognize the email.
- [ ] Only one form is visible. The hidden CMS fallback must not show a second copy.

## Send the test

Use a subject or message that is obvious, for example `CUTOVER TEST <date> <your name>`.

| Check | Pass |
| --- | --- |
| Submit from a browser that is not logged into Squarespace | [ ] |
| Success message appears | [ ] |
| Submission is in the **new** site’s Forms inbox | [ ] |
| Notification arrives at the firm address | [ ] |
| Firm recipient confirms it is the real inbox, not spam only | [ ] |
| Reply-To or the submitter email is usable for a reply | [ ] |
| Autoresponder arrives, if the old form had one | [ ] |
| A second submit with an empty required field is rejected | [ ] |

Received by: _______________  Time: _______________  Inbox (not spam): [ ]

## If it fails

| Symptom | What to fix |
| --- | --- |
| No form on the page | Form Block is missing, or the Contact page slug is not `/contact` or `/contact-us`. |
| Form shows twice | Second Form Block, or the fallback CMS region is not hidden. Check the page body and `scripts/site.js` contact handling. |
| Success message, no email | Notification address, spam folder, or Squarespace form storage set to inbox-only. |
| Email from the old site works, new site does not | You are still submitting on the live domain. Use the `*.squarespace.com/contact` URL. |
| Map loads, form area empty | `{squarespace.main-content}` inside `.wa-contact-form-slot` has no block on that page. |

Fix and retest. A pass on the old site does not count as a pass for the new site.

## Optional baseline

If the inventory test is more than a day old, send one more form on the **old** live site the morning of the flip so you know rollback email still works.
