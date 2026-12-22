# Northstar Labs

Static website for Northstar Labs, hosted on GitHub Pages at the domain in `CNAME`. No build step or package installation is required.

## Local preview

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Open http://127.0.0.1:4173.

## Pages and assets

- `index.html`: landing page, services, product introductions, About preview and contact CTA.
- `products.html`: flyerfly and Knect product catalogue.
- `about.html`: company information and four named leadership profiles.
- `contact.html`: business contact details and email-draft form.
- `styles.css`: responsive layouts, brand styles and reduced-motion-aware animations.
- `script.js`: mobile navigation, one-time headline typing and contact email composition.
- `assets/`: supplied Northstar logos and monograms, plus an SVG monogram extracted from the wordmark.

The design follows the supplied Reference.jpg with Northstar navy/cyan branding and Space Grotesk typography. Graphics use CSS and inline SVG. Only the second headline line types, once per tab session, in under a second. Below-the-fold content fades in with a 16px entrance once as it enters view. Initial content stays visible; reduced motion and no-JavaScript browsing show all content immediately. Artwork stays still; buttons, links and cards provide brief hover/focus feedback. Reduced motion shows complete text and disables transitions.

## Content still needed

- Bios for the four named partners. Names and leadership titles follow the supplied screenshot; portraits use the owner-supplied photos, stored locally in assets/team. Sarmad and Saad’s GitHub profiles cross-link their websites and LinkedIn profiles. Ahmed’s LinkedIn identifies Dawah Engineering. Adnan’s LinkedIn URL was supplied by the owner. No dummy profile links are published.
- Confirmation of the flyerfly spelling and public URL. “Explore flyerfly” opens its dedicated product section; enquiries open the Contact page with flyerfly selected.

Knect links to https://knect.cc and is described using the owner’s supplied AI-agent positioning. Smart-home automation is presented as upcoming Northstar work without a collaboration credit.

The contact form validates required fields and prepares a mailto draft. It does not submit to a server or claim a message was sent.

## Checks

JavaScript syntax and Git whitespace checks pass. HTML nesting, duplicate IDs, internal anchors and local page links were checked. Browser checks covered headline completion, product navigation, contact topic preselection, required-field validation, mobile navigation and responsive layouts.
