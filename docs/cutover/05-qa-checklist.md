# 05 — QA checklist

Run this on the new site’s `*.squarespace.com` URL before the domain moves. Repeat the starred rows on the live domain after the flip.

Browser set: desktop Chrome, desktop Safari, phone-width Safari (or a real phone).

## Routes

For each URL, the matching section is visible and the other designed sections are not. A flash of the wrong section on load is a failure.

| URL | Expect | Desktop | Phone |
| --- | --- | --- | --- |
| `/` | Hero, team, practice, office, “Why clients choose KJL” | [ ] | [ ] |
| `/who` | Attorney cards for Love, Lehmann, Boyd, Kingsbery, Labrie, Wiggins | [ ] | [ ] |
| `/what` | Two practice links | [ ] | [ ] |
| `/contact` | Address, map, one form | [ ] | [ ] |
| `/love` | Eric V. Love profile | [ ] | [ ] |
| `/lehman` | Jonathan A. Lehmann profile | [ ] | [ ] |
| `/boyd` | Abby C. Boyd profile | [ ] | [ ] |
| `/kingsber` | Walter W. Kingsbery profile | [ ] | [ ] |
| `/labrie` | Maia Labrie profile | [ ] | [ ] |
| `/wiggins` | Rachael Wiggins profile | [ ] | [ ] |
| `/estateplanning` | Estate planning page | [ ] | [ ] |
| `/estateprobatetrust` | Probate and trust page | [ ] | [ ] |
| `/blog` | Blog index in the CMS fallback, if you are keeping the blog | [ ] | [ ] |
| `/businesslaw` | Whatever you decided in the URL map. Must not be a blank designed page. | [ ] | [ ] |

Direct-load each URL. Do not only click through, because the script also runs on `popstate`. Then use the browser Back button from a profile to Home.

## Redirects

From [url-map-and-redirects.md](url-map-and-redirects.md), after mappings are saved on the new site:

- [ ] `/lehmann` lands on Lehmann’s profile
- [ ] `/kingsbery` lands on Kingsbery’s profile
- [ ] `/businesslaw` lands where you decided
- [ ] Every old Squarespace mapping from the inventory still works
- [ ] `www` and apex behave the same way they do on the old site (re-check after DNS)

## Chrome and layout

- [ ] Header stays at the top while scrolling. Page does not scroll sideways.
- [ ] Menu button opens and closes. A link in the open menu closes it.
- [ ] Background photo (`IMG_2427.jpeg`) is visible on first paint, not only after a long delay.
- [ ] Logo in the header and footer loads.
- [ ] Attorney thumbs load on Home and Who. Full photos load on each profile.
- [ ] Who-we-are cards are even. Contact row one (address card and map) is even height on desktop.
- [ ] Map stays inside its card. Form has space around it.
- [ ] Phone link is `303.443.4694`. Address is 2672 North Park Drive, Suite 100, Lafayette, CO 80026.
- [ ] Footer links: Home, Who we are, What we do, Contact.
- [ ] No Squarespace default header stacked on top of the template header.

## Content the firm should sign off

- [ ] Abby Boyd bio matches the latest copy (Baltimore, Bronfin clerkship, Lafayette).
- [ ] Maia Labrie is present, including Form 706 work.
- [ ] Rachael Wiggins is present, last name Wiggins, photo cropped the way the firm approved.
- [ ] Eric Love bio includes Kansas, Deloitte, 1994, Erie, and does not call him a CPA.
- [ ] Tagline on the homepage is the one the firm approved.

## After the domain flip (starred smoke)

- [ ] `https://kingsberyjohnson.com/` is the new design
- [ ] `https://kingsberyjohnson.com/contact` shows one form
- [ ] Live-domain form test from [04-form-email-test.md](04-form-email-test.md) is received
- [ ] GA4 Realtime or GTM shows the live hostname
- [ ] SSL padlock is valid
- [ ] A phone load on cellular data, not only office wifi
