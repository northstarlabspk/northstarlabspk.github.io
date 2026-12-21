# Northstar Labs

Static website for Northstar Labs, hosted on GitHub Pages at the domain in `CNAME`. No build step or package installation is required.

## Local preview

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Open http://127.0.0.1:4173.

## Pages and assets

- `index.html`: landing page, services, product introductions, About preview and collaboration links.
- `products.html`: flyerfly and Knect product catalogue.
- `about.html`: company information and four partner profile slots.
- `contact.html`: business contact details and email-draft form.
- `styles.css`: responsive layouts, brand styles and reduced-motion-aware animations.
- `script.js`: mobile navigation, progressive headline typing, scroll reveals and contact email composition.
- `assets/`: supplied Northstar logos and monograms, plus an SVG monogram extracted from the wordmark.

The design follows the supplied Reference.jpg with Northstar navy/cyan branding and Space Grotesk typography. Graphics use CSS and inline SVG. The headline types once, retains a stable layout and is announced as a complete heading to screen readers. Reduced motion shows complete text and disables decorative motion.

## Content still needed

- The four partners’ names, roles and bios. About currently labels these as “Partner 01–04 / Profile coming soon.”
- Confirmation of the flyerfly spelling and public URL. “Explore flyerfly” opens its dedicated product section; enquiries open the Contact page with flyerfly selected.

Knect links to https://knect.cc and is described using the owner’s supplied AI-agent positioning. Smart-home collaboration links to https://dawanjehan.com. These external sites could not be retrieved during this session.

The contact form validates required fields and prepares a mailto draft. It does not submit to a server or claim a message was sent.

## Checks

JavaScript syntax and Git whitespace checks pass. HTML nesting, duplicate IDs, internal anchors and local page links were checked. Browser checks covered headline completion, product navigation, contact topic preselection, required-field validation, mobile navigation and responsive layouts.
