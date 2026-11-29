# Stretch the Money — Remote & Side-Hustle Toolkit Directory

Live site: [https://donneshia42.github.io/side-hustle-directory/](https://donneshia42.github.io/side-hustle-directory/)

A searchable, mobile-first directory of vetted remote-income platforms, coaching tools, LLC setup services, and side-hustle apps, under the Stretch the Money, Honey brand. Sister site to the [BNPL & LLC calculators](https://donneshia42.github.io/stretch-money-tools/).

## Weekly autopilot updates

You should not need to edit HTML to add or refresh a tool.

1. Open `data/listings.json`.
2. Add or edit a listing object (name, one-sentence description, `pricingTier` of `Free` / `Freemium` / `Paid`, pricing note, best-for tag, official URL, optional `affiliateKey`, optional `featured` flag, tags).
3. If the new tool has an affiliate program, add a matching key (and official fallback) in `config.js`.
4. Commit and push to `main`. GitHub Pages will rebuild automatically.

Affiliate URLs always live in `config.js`, never in the JSON. If a `YOUR-...` placeholder is still in place, the card uses the official URL so nothing breaks.

## Featured slots and submissions

Set `links.submit` in `config.js` to a form URL or `mailto:` address when you are ready to take applications. Until then, the apply button stays hidden and a short pending note is shown instead.

## Local preview

Because listings load from `data/listings.json`, open the folder through a local server rather than a `file://` path:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080/`.
