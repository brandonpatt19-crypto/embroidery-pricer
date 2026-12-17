# Quote attribution draft

This change does not alter the pricing formula. Tag approved links with
`?ec_source=outreach` or `?ec_source=paid_search`; everything untagged,
including direct traffic and untagged referrals, is grouped under
`organic_or_direct`. The first source stays fixed for the browser tab session.
No raw query strings, prices, designs or customer names are sent with these
counters. Older data stays in aggregate totals and is not backfilled.

Read `bySource` from `/api/stats` for attributed session starts, successful
copies of non-default quotes, and print-button clicks on non-default quotes.
A non-default quote uses changed quote inputs or a successfully imported
design. Opening print is not proof that anything was printed. Repeat outputs
are actions, not unique shops; these are directional client-side counters
and not confirmed past-job comparisons. Continue logging those separately.
Run QA against a local build only, never by generating events on production.

## Review

Apply this source patch to main at cf3eb18, then run `npm ci`, `npm test`,
and `npm run build`. The build regenerates `dist/`; it is intentionally
omitted from the review patch. Review and explicitly approve before publishing.
