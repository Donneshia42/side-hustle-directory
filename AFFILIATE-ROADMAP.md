# Affiliate roadmap — top recurring and high-payout programs

These are the priority partner programs already featured (or listed) in the directory. Applications are free. Paste approved links into `config.js` — the live cards will pick them up automatically and fall back to each company's official URL until then.

Pricing and commission figures below were checked against official program pages in November 2026. Programs change terms, so re-read the signup page before you apply or promote.

## 1. GoHighLevel — 40% recurring monthly commission

- **Why it matters:** 40% of the referred customer's monthly subscription, recurring while the account stays active (for example, 40% of the $97 Starter or $297 Unlimited plan). This is the strongest recurring SaaS payout in the directory and matches tools Donneshia already uses.
- **Official signup:** [https://www.gohighlevel.com/joinaffiliate/](https://www.gohighlevel.com/joinaffiliate/)
- **Affiliate portal (existing agency accounts):** [https://affiliate.gohighlevel.com/login](https://affiliate.gohighlevel.com/login)
- **Program rules:** [https://www.gohighlevel.com/affiliate-policy/program-rules](https://www.gohighlevel.com/affiliate-policy/program-rules)
- **Config key:** `gohighlevel`

HighLevel notes that agency accounts are typically issued an affiliate link, and payouts are processed through Tipalti (commonly on the 15th for the prior month, with a minimum payout threshold). No self-referrals.

## 2. Skool — 40% recurring commission for life

- **Why it matters:** 40% of monthly recurring revenue for as long as the referred group stays paying. A natural fit next to Somebody's Daughter's Sanctuary and coaching offers.
- **Official signup:** [https://www.skool.com/affiliate-program](https://www.skool.com/affiliate-program)
- **Config key:** `skool`

Join from the official program page (Skool currently uses FirstPromoter for affiliate tracking). `skool.com/partners` is a different Platinum Partners community, not the affiliate signup.

## 3. beehiiv — 50% of subscription revenue for 12 months (up to 60% at higher tiers)

- **Why it matters:** Recurring newsletter-platform commissions for a year, with a free plan your audience can start on. Official partner materials describe 50% at the Bronze tier, 55% Silver, and 60% Gold, for 12 months, with referred users often getting 20% off for three months.
- **Official partner overview:** [https://www.beehiiv.com/partners](https://www.beehiiv.com/partners)
- **Apply / partner dashboard (Dub):** [https://partners.dub.co/beehiiv/apply](https://partners.dub.co/beehiiv/apply)
- **How to join from a beehiiv account:** [https://www.beehiiv.com/support/article/13091611134103-how-to-join-the-partner-program-and-get-your-partner-link](https://www.beehiiv.com/support/article/13091611134103-how-to-join-the-partner-program-and-get-your-partner-link)
- **Config key:** `beehiiv`

Anyone on an active beehiiv plan (including a trial) can typically join from the Partner Dashboard inside their account. Payouts are handled through Dub.

## 4. Northwest Registered Agent and ZenBusiness — high one-time LLC payouts (applications pending)

These are already wired into both this directory and the [Stretch the Money calculators](https://donneshia42.github.io/stretch-money-tools/). Donneshia's Awin applications were submitted and were pending as of late November 2026. When approval emails arrive, drop the tracking links into `config.js` under `northwest` and `zenbusiness`.

### Northwest Registered Agent

- **Payout (official program page):** $150 per business formation and $100 per registered-agent signup.
- **Official signup:** [https://www.northwestregisteredagent.com/affiliate-program/signup](https://www.northwestregisteredagent.com/affiliate-program/signup)
- **Program overview:** [https://www.northwestregisteredagent.com/affiliate-program](https://www.northwestregisteredagent.com/affiliate-program)
- **Also available on Awin** (merchant program for Northwest Registered Agent LLC).
- **Config key:** `northwest`

### ZenBusiness

- **Payout (official program page):** $75 Starter / $125 Pro / $175 Premium per completed new formation, with a 30-day cookie. Higher tiers may be available as volume grows.
- **Official affiliate page:** [https://www.zenbusiness.com/affiliate-program/](https://www.zenbusiness.com/affiliate-program/)
- **Awin merchant profile (US), merchant ID 102801:** [https://ui.awin.com/merchant-profile/102801](https://ui.awin.com/merchant-profile/102801)
- **New Awin publishers:** [https://ui.awin.com/publisher-signup/en/awin](https://ui.awin.com/publisher-signup/en/awin)
- **Config key:** `zenbusiness`

ZenBusiness states that coupon/loyalty sites and brand-bidding / paid search are not permitted.

## After approval

1. Paste each live URL into the matching key in `config.js`.
2. Leave the `…Fallback` official URLs in place.
3. Push to `main`. Cards will start using the affiliate URL and mark the link as an affiliate link in the UI.
4. Add W-9 / tax and payout details in each network (Tipalti for GoHighLevel, Stripe Connect or the Skool/FirstPromoter payout flow, Dub for beehiiv, Awin for ZenBusiness and possibly Northwest) before the first commission is paid.
