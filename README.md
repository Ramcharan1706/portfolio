# RCVERSE — Pop Edition

An original, animated, beverage-inspired personal portfolio for Cholleti Ram Charan Teja. This is a complete redesign of the previous RCVERSE portfolio, not a beverage store. The original project descriptions, real photo, experience, achievements and résumé have been retained.

## Run locally
Open index.html in your browser or serve this folder:
```sh
python -m http.server 8000
```
Open http://localhost:8000. No runtime build, database, custom backend, or package installation is required. The contact form requires an HTTPS deployment and FormSubmit activation.

## Interactions
- Full-viewport hero with photographic cutout and floating technology concept objects.
- The My idol section (#idol) includes three locally hosted MS Dhoni photographs and expandable credits.
- Rounded mobile-aware navigation and GSAP/ScrollTrigger motion. Reduced-motion users get static transitions.
- Featured project carousel (buttons, dots, arrows and touchscreen swipes), color changes, project gallery filtering, case-study drawer and saved-project shortlist.
- The shortlist is stored in localStorage, with a session-only fallback if storage is unavailable.
- Native FAQ/workshop accordions.
- Contact and feedback form posts via HTTPS to FormSubmit for delivery to ramcharancholleti@gmail.com. CAPTCHA is left enabled, a honeypot reduces spam, and the visitor is redirected to thanks.html after accepted submission.
- Downloadable résumé and verified repository links from the previous portfolio. Live-demo links include URLs supplied by the portfolio owner. Their availability can change, and the application flows were not independently verified.

Google Fonts and GSAP are loaded from their public CDNs. Local fonts and CSS/vanilla JavaScript fallbacks keep the content and core interactions available if those CDNs are blocked. If your deployment requires a fully offline or CSP-restricted setup, host approved copies of the GSAP distribution locally.

## Publish with GitHub Pages
Upload all files **inside the ZIP** (including the hidden .github directory and .nojekyll) at the repository root. This package is configured for the project site https://ramcharan1706.github.io/portfolio/ (repository Ramcharan1706/portfolio). In GitHub Settings → Pages, choose GitHub Actions, then push to main or run the included Pages workflow.

## Activate feedback email (one-time)
1. Publish the site on GitHub Pages and open https://ramcharan1706.github.io/portfolio/#contact.
2. Submit a test message with your own name and email; complete any CAPTCHA.
3. Open ramcharancholleti@gmail.com and confirm the activation email sent by FormSubmit (check Spam). FormSubmit requires this confirmation; it is not activated by committing the files.
4. Send a second test message and verify it appears in your inbox with the subject **New RCVERSE portfolio feedback** and name, email, message. Use Reply to respond to the visitor. If the inbox does not receive the message, check Spam and FormSubmit's activation status.
5. If the repository/site URL changes, update the hidden `_next` and `_url` values in index.html.

No Neon database, API key, visitor account or custom backend is needed. FormSubmit is a third-party processor and CAPTCHA can require a separate verification step. This setup has no custom database/dashboard; email is the submission record. Do not submit sensitive information. The live service activation and actual inbox delivery must be tested by the site owner.

## Edit
- index.html: copy, static project cards, embedded project-data JSON, story, achievements, contact and links. Keep card text and project details consistent. Edit repository and demo links on the cards. The carousel and drawer use those URLs. Keep the initial spotlight links aligned with the first card for visitors without JavaScript.
- styles.css: CSS variables, color themes, responsive layouts and local font definitions.
- app.js: interaction logic and GSAP animations.
- assets/: optimized WebP concept artwork, original portrait, generated portrait cutout based on that photograph, self-contained PDF résumé, and locally hosted font fallbacks with licenses.
- resume.html: editable résumé source; print to PDF and replace the PDF asset after updates.

The project sculptures are generated conceptual artwork, not screenshots of the actual applications. The hero portrait is an AI-assisted cutout derived from the original photo; the story section retains that original photograph. The site makes no invented customer reviews or commercial claims. Achievements and roles come from the previously approved portfolio content; confirm their current status before publication.

## MS Dhoni photographs

The #idol gallery uses the following photographs via Wikimedia Commons, resized and framed for the layout. The linked licenses apply to their respective images.

- [MS Dhoni (Prabhav ’23 - RiGI 2023)](https://commons.wikimedia.org/wiki/File:MS_Dhoni_%28Prabhav_%2723_-_RiGI_2023%29.jpg) by RIGI, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
- [Dhoni behind Stumps](https://commons.wikimedia.org/wiki/File:Dhoni_behind_Stumps.jpg) by Pulkitsinha, [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/).
- [Mahendra Singh Dhoni batting](https://commons.wikimedia.org/wiki/File:Mahendra_Singh_Dhoni_batting.JPG) by Dee03, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).

## Updated content
Nine featured projects, including Workplace Safety AI and BlockEstate. The owner supplied demo URLs for EVIDENCE-X, PitCrew, LearnSphere, Sound Buddy, Workplace Safety AI and ChainProof. Team 10’s second-place Hyderabad finish and national-final qualification are reported in the owner’s publicly indexed LinkedIn post reposted by teammate Sanvitha K (https://in.linkedin.com/in/sanvitha-k). The 5+ APIs, 40% case-tracking improvement, two-weeks-early site delivery and 500+ visitors are reported in the owner’s public GitHub profile README (https://github.com/Ramcharan1706/Ramcharan1706). Algorand technical lead dates were confirmed by the owner.
