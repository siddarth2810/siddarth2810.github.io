# Repository Guide

This is an Astro portfolio site using Astro pages, React islands, Tailwind, MDX content collections, and site-wide CSS variables.

## Commands

- `npm run dev` starts the local Astro dev server.
- `npm run build` runs `astro check` and then builds the static site.
- `npm run preview` serves the built output.

## Project Shape

- `src/pages` owns routes. Keep route templates thin and move reusable logic into `src/components`, `src/util`, or `src/constants`.
- `src/layouts/Layout.astro` owns global page chrome, the navbar shell, and view transitions. Every page renders the same `SiteNav` at the prose measure: an icon-only back arrow on the left (home on every page but the home page, which has none; posts go back to `/blogs/`), links on the right.
- `src/styles/global.css` owns design tokens and shared component styles. Prefer extending existing CSS variables over adding page-local color systems.
- Typography follows an Apple-inspired scale defined in `global.css`. Geist for all text (loaded from Google Fonts in `Layout.astro`, falling back to the system stack), except page titles and the hero (`.type-display`/`.type-h1`), which use Instrument Serif at 400 via `--font-display`; two weights (400 regular / 500 medium, via `--weight-regular` and `--weight-bold`). Sizes: body 17px at 1.47 line height, `.small` 14px, `.caption` 12px, `.lead` and `h4` 21px, and fluid `h1`–`h3` via `clamp()` (`--text-h1`…`--text-h3`). Each step has a `--leading-*` and `--tracking-*` token; never write a literal line height or letter spacing, and never `normal`. Code uses Geist Mono (`--font-mono`). The `.type-*` utilities map onto this scale: display/h1 → h2 in Instrument Serif (32–48px, the largest size the site uses), h2 → h4 (21px), h3/m → body, s → small, xs/titles → caption. Article headings sit below the post title: prose h1/h2 → 21px, h3–h6 → body medium.
- Hover: inline links in text are `--link` blue and underline on hover. Rows, cards and nav never underline; their hover is a colour change only to `--link`, the site's only hover colour (titles, nav, meta, icons' labels). Never hover to `--ink`: after the 10:1 palette, `--muted` and `--ink` are too close to read as a change. The button is the one exception: its background darkens to `--accent-hover`.
- Spacing is a nine-step 4px scale (`--s-1` … `--s-24`) in `global.css`. Use only those tokens. A gap that seems to need an off-scale value is a wrong gap, not a missing token.
- `src/content/blog` contains filesystem-backed MDX posts. Do not hardcode new local posts in page code.
- `src/constants/blogs.json`, `src/constants/projects.json`, and `src/constants/socials.json` are data files for external writing, project cards, and social links.
- `public/community` contains community images referenced by `src/components/CommunityGrid.tsx`.

## Guardrails

- Do not edit `dist`, `node_modules`, `.astro`, or copied reference assets.
- Preserve the content collection flow for blogs: frontmatter in MDX, listing in `src/pages/blogs/index.astro`, and detail rendering in `src/pages/blogs/[...slug].astro`.
- The site is light only. There is no dark theme, theme toggle or theme script; do not add `html[data-theme]` styles.
- Use existing fonts and palette tokens from `src/styles/global.css` unless the user explicitly asks for visual redesign.
- Set type with a `.type-*` token or the base `h1`–`h4`/`.lead`/`.small`/`.caption` styles, never with Tailwind `text-*`/`leading-*`/`font-*` sizing classes or a raw `font-size`. Only two weights exist (400 and 500); set them with the weight tokens, never a literal. Only the `clamp()` heading sizes are fluid; everything else is fixed.
- Colours, radii and layout come from the Apple tokens in `global.css` (`--bg`, `--bg-alt`, `--text`, `--text-secondary`, `--border`, `--link`, `--accent`, `--radius-*`, `--content-width`). Older names (`--fg`, `--muted`, `--rule`, `--surface`, …) are aliases onto them. `.card`, `.section`, `.section-alt` and `.button` are available. Prose measure is fixed at `--measure-prose` (576px, ≈62ch) and must not grow with the viewport.
- Prefer small, typed utilities over repeated inline snippets when adding paths, external links, dates, or content helpers.
