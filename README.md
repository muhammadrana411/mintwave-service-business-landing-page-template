# Mintwave — Service Business Landing Page Template

A responsive, presentation-only landing page template built with plain HTML and CSS, local fonts, and placeholder SVG images. Mintwave pairs a cobalt blue theme with lemon yellow accents for service business layouts.

**This is a visual template. All links, buttons, form fields, and other controls are intentionally inactive.** It contains no email service, payment gateway, admin dashboard, database, spreadsheet integration, analytics, tracking, cookies, or browser storage. The public JavaScript file contains a comment only.

## Explore Mintwave

- [Showcase](https://muhammadrana411.github.io/mintwave-service-business-landing-page-template/)
- [Live preview](https://muhammadrana411.github.io/mintwave-service-business-landing-page-template/preview/)
- [Download the template ZIP](https://github.com/muhammadrana411/mintwave-service-business-landing-page-template/releases/latest/download/mintwave-template.zip)

The showcase has working preview and download links. The template pages themselves remain inactive. The downloadable ZIP contains the template and guides, without the showcase or Git history.

## Included designs

- Landing page with a hero, project previews, benefits, process steps, pricing, comparison, testimonials, FAQs, and closing CTA.
- Supporting gallery, disabled onboarding form mockup, sample privacy and terms layouts, and themed 404 page.
- Local Inter fonts, placeholder illustrations, and decorative icons.
- Static WhatsApp sample card, cookie icon, arrows, checks, stars, and FAQ indicators.
- Responsive layouts for desktop and mobile.

All content is sample copy. The privacy and terms pages are layout examples, not policies for an operating business. The dummy email shown in a disabled field is a visual placeholder. No messages or submissions are processed.

## Preview locally

Open `dist/index.html` in a browser. Open the other HTML files directly to review their layouts; the navigation links are inactive.

For an optional local HTTP preview, install Node.js 18 or newer and run:

```sh
npm start
```

Visit <http://127.0.0.1:4173>. No dependency installation or build step is required. The Node preview only reads and serves files from `dist/`, accepts GET and HEAD requests, and serves the custom 404 page for missing paths. It does not store data or process submissions.

Check the two JavaScript files for syntax errors with:

```sh
npm run check
```

## Customize the template

Start with [CUSTOMIZATION.md](CUSTOMIZATION.md) for content, image, color, font, and layout editing instructions.

- `dist/index.html`: landing page content and sections.
- `dist/examples.html`: project gallery layout.
- `dist/onboarding.html`: disabled form design.
- `dist/privacy.html` and `dist/terms.html`: sample document layouts.
- `dist/404.html`: missing-page design.
- `dist/styles.css`: base theme, components, and responsive styles.
- `dist/template.css`: template identity, decorative icons, and inactive-control styling.
- `dist/forms.css` and `dist/404.css`: page-specific styles.
- `dist/assets/`: local fonts and placeholder images.
- `dist/script.js`: comment-only placeholder; keep it empty of executable code.

Keep template edits presentation-only unless functionality is explicitly requested. Showcase source is in `showcase/`; the published static site is on the separate `gh-pages` branch. No deployment configuration is included in the template files. The pages contain `noindex,nofollow` metadata and `robots.txt` disallows crawling; these are indexing preferences, not access protection.

## Font license

The bundled Inter fonts use the SIL Open Font License 1.1. Retain `dist/assets/fonts/OFL.txt` when redistributing them. The font license applies to the fonts; this repository does not currently include a license granting reuse of the remaining template files.
