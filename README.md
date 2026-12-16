# CLOUD 9 — GitHub Pages website

A responsive three-page static website concept for CLOUD 9:
- `index.html` — Home
- `discover.html` — Ingredients, product features and interactive colour-shift illustration
- `rewards.html` — Scan 10, Get 1 Free promotion and a local demo progress tracker

## Publish free with GitHub Pages

1. Sign in or create a free account at https://github.com/.
2. Create a new **public** repository. A suggested name is `cloud9-website`.
3. Upload the contents of this folder to the repository's root. Keep the `assets` folder structure intact.
4. Open the repository's **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch **main** and folder **/(root)**, then click **Save**.
7. Wait for GitHub Pages to publish. Your site address will look like `https://YOUR-USERNAME.github.io/cloud9-website/`.

If you name the repository `YOUR-USERNAME.github.io`, the site address will instead be `https://YOUR-USERNAME.github.io/`.

## Important project notes

- This is a static front-end website. The rewards page includes an interactive **demo** tracker saved in the visitor's browser. It is not a real loyalty system.
- Do not use the demo tracker to issue real rewards. A production rewards programme needs a backend/database, customer authentication, unique single-use bottle-code validation, and a seller-side redemption check.
- The product bottle shown on the home page is a CSS illustration, not a photograph of the final bottle. Replace it with an approved product photograph when available.
- Ingredient descriptions are general. Confirm the final recipe, caffeine status, nutritional values, allergens, shelf life and storage instructions before making definitive product claims.
- Social links and contact details have not been invented. Add official brand accounts and contact information when available.
- The Google Fonts connection requires an internet connection; the site uses fallback fonts if unavailable.

## Customising the website

- Edit text in the three HTML files.
- Change colours near the top of `assets/css/styles.css` in the `:root` section.
- Edit interactions in `assets/js/script.js`.
