# velvetislands.com

A static site: plain HTML, pictures and one small script. There is nothing to install or build. Netlify serves this folder as it is.

## This repo is public

Paid course material must never be committed: the book, the paid lessons, brushes, swatches, velvet textures and templates. Payhip delivers those. `.gitignore` blocks them by file type and folder name, but it can't stop files uploaded through GitHub's website.

## What's here

| Path | What it is |
|---|---|
| `index.html` | Home page, course offer and community signup |
| `free-lesson.html` | Free lesson and book sample |
| `thank-you.html` | Where Payhip sends buyers after they pay. `site.js` adds its address to each buy link |
| `course-details.html`, `free-lesson-details.html` | The detailed descriptions. `site.js` shows them in a pop-up, and they also work as pages. Match any change to the Payhip listings |
| `details.css` | Styles for the descriptions and the pop-up |
| `privacy.html` | Privacy policy. Update it when a new service handles visitor data |
| `site.js` | Animations, email form and reader window |
| `reader/` | The page-turning reader and its page pictures |
| `downloads/` | The free lesson ZIP and the book sample PDF |
| `images/`, `video/` | Pictures and painting animations |

## Branches

Netlify publishes `main` to velvetislands.com. The `claude/website` branch has its own test address, <https://claude-website--velvetislands.netlify.app>, for checking changes first.

## Community page

There isn't one yet. The old "opening soon" page is in this repo's history (`community.html`, before December 29, 2026). When the community is ready, remove the two redirects in `netlify.toml`.

## Quotes in styles

Netlify rewrites links to our own pages, and it breaks a `style` that has quote marks inside it. Write font names in `style` attributes without quotes: `font-family: Libre Franklin`.

## Before going live

1. **Checkout.** Every buy button links straight to Payhip's checkout, `https://payhip.com/buy?link=j7DlO`. To change the product, replace `j7DlO` in the HTML pages and in `reader/`. Place one real order before launch.
2. **Free lesson.** Its button goes to the free Payhip product `TCUyF`. Payhip collects the email address and sends the files, then brings people back to `free-lesson.html?lesson=open`, which opens the reader.
3. **Community form.** It is on the home page. Netlify stores these addresses under Forms, in `community-list`, as long as form detection is on. It doesn't email the visitor.
4. **Privacy policy.** Read `privacy.html` and confirm it matches what the site really does. Update it when a mailing service is chosen.

## The reader

The page turn is StPageFlip 2.0.7 and the zoom is Panzoom 4.6.2. Both are MIT licensed and are inside the reader files with their notices. The reader shows pictures of pages, so the downloads stay available for people who use a screen reader.

The Payhip step is a light gate: the free files can be opened directly by anyone who knows their address.

## Look at it on your own computer

    python3 -m http.server 8123

Then open <http://localhost:8123>. The community form only works on Netlify.
