# 03 — Copy analytics

Do this on the **new** site, while the domain is still on the old site. Tracking that lives only in the old site’s settings will go dark the moment the domain moves.

## What stays put without any work

`site.region` already includes `{squarespace-headers}` in `<head>` and `{squarespace-footers}` before `</body>`. Squarespace uses those to print Code Injection and its own scripts. Do not remove them.

## Copy verbatim

From the inventory in [01-preflight-inventory.md](01-preflight-inventory.md):

1. Paste Header Code Injection into the new site. Do not reformat, remove comments, or drop a second snippet that “looks duplicate.”
2. Paste Footer Code Injection the same way.
3. Paste any Lock Page / Order Confirmation injection if the inventory has it.
4. Re-enter GA4 or GTM anywhere the old site had them **outside** Code Injection (connected accounts, Marketing settings, External API keys).
5. Re-add Search Console verification if it was a meta tag or a DNS TXT. A DNS TXT on the domain does not need to be re-added if you are not changing DNS. A meta tag inside Code Injection is covered by step 1.
6. Recreate URL mappings after you have the list in [url-map-and-redirects.md](url-map-and-redirects.md). Mappings are not analytics, but they live next to this work and are easy to forget.

## What will not match after launch

| System | After the domain moves |
| --- | --- |
| GA4 / GTM with the same IDs | Same property. Realtime should show the new page loads. |
| Squarespace Analytics | New site starts at zero. Old charts stay on the old site. Do not expect the history to merge. |
| Form submissions | New inbox on the new site. Old submissions stay on the old site. |

## Check before the domain flip

On the new site’s `*.squarespace.com` URL, in a private window:

- [ ] View source. Header injection from the old site is present.
- [ ] View source. Footer injection from the old site is present.
- [ ] If GTM is used: the container request appears in the network panel.
- [ ] If GA4 is used: Realtime (or GTM Preview) shows a `page_view` on `/` and on `/contact`.
- [ ] No mixed-content or blocked-script errors caused by the paste.

A hit on `*.squarespace.com` is enough to prove the snippet runs. You will re-check on the real domain after the flip.

## If Realtime stays empty

1. Confirm the ID in the new site matches the inventory character for character.
2. Confirm the injection landed in Header or Footer the same way it was on the old site. Some snippets must be in the header.
3. Disable ad blockers and retry in a private window.
4. Do not move the domain while this is unexplained if the old site currently shows traffic in that same property.
