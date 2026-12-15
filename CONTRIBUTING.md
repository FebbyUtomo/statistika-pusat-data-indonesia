# Contributing

Thanks for helping keep Indonesia's statistics accurate and accessible.

## Ground rules

- Every figure must come from an official BPS (Statistics Indonesia) release.
  Cite the release number and year next to the number, the way existing pages do.
- No build step, no dependencies, no network calls. The site must keep working
  offline from plain files in `app/`.
- Keep pages usable on low-end phones: small files, no heavy frameworks.

## Making a change

1. Fork the repo and create a branch.
2. Edit the data in `app/data.js` or the page in `app/index.html`.
3. Open `app/index.html` in a browser and check desktop and mobile widths.
4. Open a pull request describing the source release for any number you changed.

## Reporting wrong data

Open an issue with the page, the figure shown, and the BPS release that
contradicts it. Data corrections are the most valuable contribution here.
