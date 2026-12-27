# CHARANVERSE — Pop Edition

An original, animated, beverage-inspired personal portfolio for Cholleti Ram Charan Teja. This is a complete redesign of the previous CHARANVERSE portfolio, not a beverage store. The original project descriptions, real photo, experience, achievements and résumé have been retained.

## Run locally
Open index.html in your browser or serve this folder:
```sh
python -m http.server 8000
```
Open http://localhost:8000. No runtime build, database, backend, or package installation is required.

## Interactions
- Full-viewport hero with photographic cutout and floating technology concept objects.
- Rounded mobile-aware navigation and GSAP/ScrollTrigger motion. Reduced-motion users get static transitions.
- Featured project carousel (buttons, dots, arrows and touchscreen swipes), color changes, project gallery filtering, case-study drawer and saved-project shortlist.
- The shortlist is stored in localStorage, with a session-only fallback if storage is unavailable.
- Native FAQ/workshop accordions.
- Validated contact form prepares a mailto message in the visitor's email app. No messages or subscriptions are transmitted automatically.
- Downloadable résumé and verified repository links from the previous portfolio. A live link is included only where supplied in the project documentation.

Google Fonts and GSAP are loaded from their public CDNs. Local fonts and CSS/vanilla JavaScript fallbacks keep the content and core interactions available if those CDNs are blocked. If your deployment requires a fully offline or CSP-restricted setup, host approved copies of the GSAP distribution locally.

## Publish with GitHub Pages
Upload all files **inside the ZIP** (including the hidden .github directory and .nojekyll) at the repository root. For the user site, the repository name is Ramcharan1706.github.io. In GitHub Settings → Pages, choose GitHub Actions, then push to main or run the included Pages workflow.

## Edit
- index.html: copy, static project cards, embedded project-data JSON, story, achievements, contact and links. Update both each card and the corresponding JSON entry when editing a project.
- styles.css: CSS variables, color themes, responsive layouts and local font definitions.
- app.js: interaction logic and GSAP animations.
- assets/: optimized WebP concept artwork, original portrait, generated portrait cutout based on that photograph, self-contained PDF résumé, and locally hosted font fallbacks with licenses.
- resume.html: editable résumé source; print to PDF and replace the PDF asset after updates.

The project sculptures are generated conceptual artwork, not screenshots of the actual applications. The hero portrait is an AI-assisted cutout derived from the original photo; the story section retains that original photograph. The site makes no invented customer reviews or commercial claims. Achievements and roles come from the previously approved portfolio content; confirm their current status before publication.
