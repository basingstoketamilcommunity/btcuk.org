# Basingstoke Tamil Community website

Static, mobile-friendly site for the Basingstoke Tamil Community, hosted on GitHub Pages at <https://btcuk.org>.

## Local development

```sh
npm ci
npm run build
```

The built site is written to `dist/`. The build generates local, minified Tailwind CSS, creates optimized WebP/JPEG image variants, and stages only public site files. The `production-pages` workflow deploys `dist/` after changes are pushed to `main`.

## Updating content

- Update trustees and event listings in `data/content.json`.
- Add only approved, consented testimonials to `data/testimonials.json`; these entries are public.
- Add event photos and videos under `assets/images/` and `assets/videos/`.
- Registration and membership forms are hosted by Google Forms. Review their data collection and privacy notices before sharing them.

Do not submit private information through GitHub issues or commit unapproved testimonials. GitHub-hosted issue and repository content is public.

## Security and performance

- The site has no server-side application or embedded third-party styling runtime.
- The production workflow has explicit, minimal Pages permissions and pins its Actions to immutable revisions.
- Images are optimized during the build; gallery videos load only when a visitor selects them.
- Public content is rendered as text rather than interpreted as HTML.

## Contact

Basingstoke Tamil Community: <basingstoketamilcommunity@gmail.com>
