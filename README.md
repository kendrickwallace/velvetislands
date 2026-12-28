# velvetislands.com

A static site: plain HTML, pictures and one small script. There is nothing to install or build. Netlify serves this folder as it is.

## This repo is public

Paid course material must never be committed: the book, the paid lessons, brushes, swatches, velvet textures and templates. Payhip delivers those. `.gitignore` blocks them by file type and folder name, but it can't stop files uploaded through GitHub's website.

## What's here

| Path | What it is |
|---|---|
| `index.html` | Home page and course offer |
| `community.html` | "Opening soon" page with an email form |
| `free-lesson.html` | Free lesson, email form and book sample |
| `thank-you.html` | Where Payhip sends buyers after they pay. `site.js` adds its address to each buy link |
| `privacy.html` | Privacy policy. Update it when a new service handles visitor data |
| `site.js` | Animations, email form and reader window |
| `reader/` | The page-turning reader and its page pictures |
| `downloads/` | The free lesson ZIP and the book sample PDF |
| `images/`, `video/` | Pictures and painting animations |

## Branches

Netlify publishes `main` to velvetislands.com. The `claude/website` branch has its own test address, <https://claude-website--velvetislands.netlify.app>, for checking changes first.

## Before going live

1. **Checkout.** Every buy button links straight to Payhip's checkout, `https://payhip.com/buy?link=j7DlO`. To change the product, replace `j7DlO` in the HTML pages and in `reader/`. Place one real order before launch.
2. **Email form.** Netlify finds the form when it deploys, as long as form detection is on under Forms. If it is off, the form shows an error and the lesson stays closed. Addresses appear under Forms, in `free-lesson` and `community-list`. Netlify only stores them; it doesn't email the visitor.
3. **Privacy policy.** Read `privacy.html` and confirm it matches what the site really does. Update it when a mailing service is chosen.

## The reader

The page turn is StPageFlip 2.0.7 and the zoom is Panzoom 4.6.2. Both are MIT licensed and are inside the reader files with their notices. The reader shows pictures of pages, so the downloads stay available for people who use a screen reader.

The email form is a light gate: the free files can be opened directly by anyone who knows their address.

## Look at it on your own computer

    python3 -m http.server 8123

Then open <http://localhost:8123>. The email form only works on Netlify.
