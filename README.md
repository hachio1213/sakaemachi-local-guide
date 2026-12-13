# Sakaemachi Local Guide — first prototype

## Files
- `index.html`: bilingual responsive website (Japanese / English)
- `stores.js`: store directory data; edit this file to add/update venues

## Preview locally
Keep `index.html` and `stores.js` in the same folder, then open `index.html` in a browser.
For best results, use a simple local web server or deploy the folder as-is.

## Publish for free with GitHub Pages
1. Create/sign in to a GitHub account.
2. Create a **public** repository, e.g. `sakaemachi-local-guide`.
3. Upload both files (`index.html`, `stores.js`) to the repository root.
4. Open **Settings → Pages**.
5. Under Build and deployment, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
6. Wait for the published URL shown in the Pages section.

GitHub Pages free hosting requires a public repository for GitHub Free. The site source and directory data will therefore be publicly visible. Do not put private contact details or credentials in these files.

## Important data-quality note
The included eight venues are an initial research seed, not a verified directory. Opening times are third-party listing values and may be outdated or differ by weekday. Smoking and payment details are intentionally `unknown`. Confirm each item directly with the venue before publishing as fact.

## Editing the directory
Open `stores.js`. For each venue:
- `hours`: visible opening-hours text; use `""` if unknown.
- `smoking`: `yes`, `no`, or `unknown`.
- `payment`: any of `cash`, `card`, `qr`, `electronic`; use `[]` if unknown.
- `hoursNote`: keep `true` for third-party/unverified hours; change only after direct confirmation.
