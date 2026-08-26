# Eazy-D Driving Academy — Pitch Website

A single-page pitch website for Eazy-D Driving Academy, a K53 driving school
serving Cape Town's Southern Suburbs. Built with plain HTML, CSS, and vanilla
JavaScript — no frameworks, no build step, no backend.

## Files

- `index.html` — page content and structure (all sections, plus SEO/schema tags in `<head>`)
- `styles.css` — all styling (mobile-first, with `@media` breakpoints for larger screens)
- `script.js` — smooth scrolling, the WhatsApp contact form, and the testimonial carousel arrows

## Previewing it locally

Because this is just static files, you don't need to install anything to
look at it — but opening `index.html` directly by double-clicking it can
cause some browsers to block things, so it's best to serve it with a tiny
local web server. Pick whichever of these you have installed:

**Python (already installed on most Macs/Linux):**

```bash
cd eazy-d-website
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser.

**Node.js (if you have `npx`):**

```bash
cd eazy-d-website
npx serve .
```

It will print a local URL to open (usually http://localhost:3000).

**VS Code:**

Install the "Live Server" extension, right-click `index.html`, and choose
"Open with Live Server."

## How the WhatsApp form works

The contact form doesn't send data anywhere or use a backend. When you
click "Send via WhatsApp," `script.js`:

1. Reads the Name, Phone, and Message field values.
2. Checks that Name and Phone aren't empty (shows an error if they are).
3. Builds a plain-text message like `Hi David, my name is Jane. My number is 082 123 4567. ...`
4. URL-encodes it and redirects the browser to `https://wa.me/27725376551?text=...`,
   which opens WhatsApp (app or web) with that message pre-filled, ready to send.

## Notes for going live

- Replace the placeholder `og:image` URL in `index.html` with a real hosted image once you have one.
- If you add photos of David/Ezad later, remember to give them descriptive `alt` text.
- If you collect real Google/Facebook reviews, you can add an `aggregateRating` field to the
  `DrivingSchool` JSON-LD block in `index.html`'s `<head>`.
