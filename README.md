# Tuyba Umrah — website

Static website: 9 pages, no build step needed.

Pages: index.html (Home), packages.html, package.html, journey.html (Create Your Journey),
guides.html, article.html, about.html, contact.html, faq.html.

## Deploy on Vercel
Option A — drag and drop: go to vercel.com/new, choose "Deploy" with no framework,
and upload this folder (or push it to a GitHub repo and import that repo).
Framework preset: "Other". Build command: none. Output directory: leave empty (root).

Option B — Vercel CLI: run `npx vercel` inside this folder, then `npx vercel --prod`.

vercel.json turns on clean URLs (/packages instead of /packages.html).

## Edit content
- Text and layout of each page: assets/js/pages/<page>.js (the markup is inside it)
- Header and footer: assets/js/shared.js
- Colors, animations, buttons: assets/site.css
- Photos: assets/img/

Forms are front-end only (they show a thank-you screen and a reference number).
Connect them to your CRM, email service or a form backend before going live.
