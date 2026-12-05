# Customizing Mintwave

Use this guide to edit the appearance and sample content while keeping controls inactive and assets local.

## 1. Edit headings and paragraphs

Open the relevant HTML file in `dist/`. Most landing page content is in `index.html`. Search for the section IDs `examples`, `how-it-works`, `plans`, `comparison`, `testimonials`, and `faqs`, or for the visible sample text.

The main landing page headings include short bracketed section labels, such as `(Portfolio section)`, to explain the content each section needs. Replace these cues with your own content when adapting a copy.

Change text inside existing elements without removing their classes or IDs. For example:

```html
<h2 id="examples-heading">This is a <em>heading</em></h2>
<p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
```

Replace the text while preserving `<em>` where you want the accent styling. Keep a similar copy length to avoid unexpected wrapping. The hero includes deliberate `<br>` line breaks; review those when editing its heading.

Use dummy content in this reusable template. A request to adapt a separate copy for a real business should explicitly specify the business content and any desired functionality.

## 2. Update repeated text consistently

The identity is plain text: `Mintwave — Service Business Landing Page Template`. Its visible parts use `.template-wordmark` and `.template-descriptor`. If a different template name is explicitly requested, update all page titles and visible instances, the static WhatsApp card, README, and package metadata together. Keep the identity as text without adding a business logo or branded favicon.

Each HTML page has independent markup. Headers, footers, and icons are not generated from shared components. Update repeated content in every affected page. Footers should continue to say `Sample footer text` in the reusable template.

Page titles and description metadata live inside each file's `<head>`. The privacy and terms pages contain sample copy only.

## 3. Change cards, prices, FAQs, and testimonials

Edit the relevant section in `index.html`. Preserve surrounding containers and classes so the grid and responsive styling continue to work.

- To add a card, duplicate one complete sibling `<article>` and change its dummy copy or local image.
- Give duplicated IDs unique values and update associated `aria-labelledby`, `aria-describedby`, and label `for` references.
- Pricing labels and amounts are display text. Keep the pricing switch and CTA controls disabled.
- FAQ indicators are decorative. Keep questions inactive and answers as static previews.
- Testimonial names, quotations, ratings, and carousel controls are sample visuals. Keep carousel buttons disabled.

Do not add click handlers or scripts when changing these designs.

## 4. Replace placeholder images and icons

Images live in `dist/assets/placeholders/`. Replace a placeholder using its existing filename, or add a local image and update the relevant `<img src>` attributes. If changing the hero filename, also update its image preload in the page's `<head>`.

Keep image proportions close to the originals, preserve width and height attributes where appropriate, and write descriptive `alt` text. Use assets you have permission to distribute. Do not embed private screenshots, credentials, or remote image URLs.

Many decorative icons use inline SVG symbols referenced by `<use href="#arrow">` and similar fragments. Those fragments select local SVG artwork; they are not navigation destinations. Keep icon IDs and references in sync, and retain `aria-hidden="true"` for purely decorative graphics.

The WhatsApp card and cookie icon are static artwork. They must not open, close, send messages, set preferences, or use real contact details.

## 5. Change colors, typography, and spacing

Start with the `:root` variables near the top of `dist/styles.css`:

```css
:root {
  --ink: #202635;
  --muted: #535f73;
  --purple: #2454c6;
  --mint: #f4eb62;
  --border: #dfe5f1;
  --white: #FFFFFF;
  --gradient-start: #153caa;
  --gradient-end: #2862d8;
  --radius: 20px;
}
```

These variables cover the main theme. Some decorative elements use direct color values in `template.css` or SVG artwork, so review those when changing the palette. Update HTML `theme-color` metadata if needed.

Use `template.css` for template identity, the static sample card, icons, and control overrides. Use `forms.css` for the form mockup and `404.css` for the error page. Check each page's stylesheet links before editing page-specific rules.

Fonts are loaded locally using `@font-face` in `styles.css`. When replacing them, update font declarations, font-family rules, and HTML font preloads. Keep the relevant font license with the files.

Preserve responsive media queries. Test long headings and card content at desktop and mobile widths before changing spacing globally.

## 6. Keep the template inactive

- Anchors have no `href` and use `aria-disabled="true"`. Do not add destinations, including `#`, `mailto:`, `tel:`, or messaging URLs.
- Buttons and fields retain `disabled`. `aria-disabled` alone does not disable a native form control.
- Do not add real forms, submission actions, validation, upload handling, or input collection.
- Keep `dist/script.js` comment-only. Do not add event handlers, timers, network calls, storage, tracking, or external scripts.
- Keep backend, admin, authentication, email, payment, database, spreadsheet, and deployment files out of this template.
- Keep dependencies absent. The optional Node preview is read-only development tooling.

CSS hover and focus styling may remain as visual treatment. Static cards may resemble popups, but must not become interactive.

## 7. Review your edits

Run `npm run check`, then open every changed HTML page. Review at approximately 390px and 1440px viewport widths for overflow, text wrapping, image proportions, and icon alignment. Confirm that controls remain disabled and no network services or external assets were added.

With `npm start`, the preview is at `http://127.0.0.1:4173`. Visit a missing path to review the themed 404 page. Its asset URLs begin with `/` so they work for nested missing paths when `dist/` is served at the site root. A future subdirectory-hosted copy would need those paths adjusted separately.

## Example editing brief

```text
Follow CUSTOMIZATION.md when editing.
In dist/index.html, update [section ID] with the following dummy copy:
[paste headings, paragraphs, and sample labels].
Use local placeholder images and preserve the Mintwave theme and responsive layout.
Keep all links without destinations, controls disabled, decorative icons intact,
and dist/script.js comment-only. Add no dependencies or functionality.
Check the changed layout on mobile and desktop and run npm run check.
Summarize the edited files and verification performed.
```
