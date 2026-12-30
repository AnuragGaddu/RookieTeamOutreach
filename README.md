# FRC Team 5160 — The Chargers Rookie Team Outreach

A pure static one-page site for GitHub Pages. There is no build step.

Live URL (when Pages is enabled from the repository root):

`https://anuraggaddu.github.io/RookieTeamOutreach/`

## Files

- `index.html` — page structure
- `styles.css` — layout and responsive design
- `script.js` — navigation, FAQ accordion, mentorship form, and guide unlock flow
- `.nojekyll` — tells GitHub Pages not to run Jekyll
- `assets/` — local SVG logo, favicon, and icons
- `guides/` — free FRC Rookie Survival Guide PDFs

All asset paths are relative (`./styles.css`, `./script.js`, `./assets/...`, `./guides/...`) so the site works from a project Pages subdirectory.

## Local preview

From the repository root:

```bash
python3 -m http.server 8080
```

Then open `http://127.0.0.1:8080/`.

## GitHub Pages

1. Push this repository to `main`.
2. In GitHub: **Settings → Pages**.
3. Set **Source** to **Deploy from a branch**.
4. Choose branch `main` and folder `/ (root)`.
5. Save. The project site is served at `https://anuraggaddu.github.io/RookieTeamOutreach/`.

## Mentorship form delivery (optional)

The form always validates in the browser and then shows a confirmation card with **Copy Request Summary**. No team email address is hardcoded.

To deliver requests automatically, edit `FORM_CONFIG` at the top of `script.js`.

### Formspree

1. Create a form at [https://formspree.io/](https://formspree.io/).
2. Copy the form endpoint, which looks like `https://formspree.io/f/yourFormId`.
3. Set:

```js
const FORM_CONFIG = {
  formspreeEndpoint: "https://formspree.io/f/yourFormId",
  teamEmail: "",
};
```

### Team email

If you prefer a `mailto:` handoff, set a real team inbox that the maintainers control:

```js
const FORM_CONFIG = {
  formspreeEndpoint: "",
  teamEmail: "your-team-inbox@example.org",
};
```

Replace the example address with the actual team email. Leave both values empty to keep the copy-only flow.

If both values are set, Formspree is used first.

## Free Rookie Survival Guide

The guide section offers two free PDFs:

- `guides/FRC_Rookie_Guide_Designed.pdf` — designed 14-page version
- `guides/FRC_Rookie_Guide_Content_Driven.pdf` — text-focused 9-page version

Visitors enter an email to unlock the download. The unlock is stored in `localStorage`. No Formspree endpoint or email address is hardcoded.

### Collect guide emails with Formspree

1. Create a free form at [https://formspree.io/](https://formspree.io/).
2. Copy the form endpoint, which looks like `https://formspree.io/f/yourFormId`.
3. Paste that endpoint into the `GUIDE_FORM_ENDPOINT` constant at the top of `script.js`:

```js
const GUIDE_FORM_ENDPOINT = "https://formspree.io/f/yourFormId";
```

When `GUIDE_FORM_ENDPOINT` is set, the page POSTs the email, optional team number, version, and timestamp as JSON. If the request fails, the download still unlocks.

Leave `GUIDE_FORM_ENDPOINT` empty to skip the network call.

The mentorship form uses a separate constant, `FORM_CONFIG.formspreeEndpoint`. Create a second Formspree form if you want those requests delivered too, then paste that endpoint there.

## Mentorship

Team 5160 rookie outreach on this site is 100% free peer mentorship: workshops, code reviews, and Q&A with no fees.

## Public links used on the site

- [The Blue Alliance — Team 5160](https://www.thebluealliance.com/team/5160)
- [FRC2026](https://github.com/frc-5160-the-chargers/FRC2026)
- [Instagram @5160chargers](https://www.instagram.com/5160chargers/)
- [WPILib Docs](https://docs.wpilib.org/)
- Additional community and open-source resources are listed in the Resources section of `index.html`.

This site does not invent statistics, quotes, member names, phone numbers, or email addresses.
