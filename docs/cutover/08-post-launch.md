# 08 — Post-launch

The domain is on the new site. The old site stays in the account, published, with no custom domain.

## Same day

- [ ] Form test from a network that is not the office (phone cellular is enough)
- [ ] Firm confirms the notification email, and that a reply to the visitor works
- [ ] Outside email to the firm address still arrives (mail DNS)
- [ ] GA4 Realtime or GTM shows the live hostname for `/`, `/who`, `/contact`
- [ ] No traffic cliff versus a normal hour last week. A cliff usually means the injection did not copy.
- [ ] SSL still valid an hour after the flip
- [ ] `www` and apex redirect the way they used to
- [ ] Search result or a known old link: `/lehmann`, `/kingsbery`, `/estateplanning`
- [ ] Blog index and one old post, if the blog was kept

## Next day

- [ ] Squarespace form inbox on the new site has the launch-day tests and any real submissions
- [ ] Spam folder at the firm was checked
- [ ] No one on the firm called in a broken page. If they did, add the URL to the redirect list rather than hot-fixing during a meeting.
- [ ] Old site still loads on its `*.squarespace.com` URL, in case you need rollback overnight

## 48–72 hours

Only after the checks above are quiet:

- [ ] Decide whether to keep paying for the old site. Keeping it is the safer rollback. Unpublishing it is optional and makes rollback slower.
- [ ] Do not delete the old site in this window.
- [ ] If Squarespace Analytics is what the firm looks at, tell them the chart reset is expected and that history is on the old site.

## Later, not launch week

- Fix the template slugs `/lehman` and `/kingsber` only if you would rather serve the old spellings without a redirect. That is a code change in `site.region` and `scripts/site.js`, plus a new upload. The redirects cover launch.
- Style the blog if the CMS fallback looks unfinished. It is not a reason to roll back if posts are reachable.
- Image and copy tweaks go to the new site only.
