# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

A **technical communication digital portfolio** built with Jekyll and the `minima` theme, for a
course assignment (Module 5 Major Assignment). It is graded on usability, clarity, and accessible
navigation, which is why the accessibility details below are requirements rather than polish.

The published site is served from the `docs/` directory, and GitHub Pages rebuilds it on push to
`main` — there is no CI workflow.

The site was previously a personal dev homepage with a blog and two side-panel games (Tetris,
tic-tac-toe). Those were deliberately removed during the portfolio restructure; see
*Removed content* below before reinstating anything.

## Commands

```bash
make run                     # from repo root: serves the site at http://localhost:4000
bundle exec jekyll serve     # equivalent, but must be run from docs/
bundle exec jekyll build     # from docs/
bundle install               # from docs/, after changing the Gemfile
```

Ruby, Jekyll, and bundler come from the Nix flake devShell: `direnv allow` (`.envrc` is `use flake`)
or `nix develop`. Without that shell the `bundle` commands won't resolve.

There are no tests, no linter, and no build or bundling step for the JS and SCSS — Jekyll's own
Sass pipeline is the whole asset build. Don't go looking for one.

`docs/Gemfile.lock` is gitignored, so a fresh clone or git worktree has no lockfile. Bundler then
resolves the Gemfile from scratch and fails on `wdm` — a Windows-only gem that `Gemfile` guards with
`:install_if => Gem.win_platform?`, which blocks installation but not resolution. Run
`bundle install` first in any new checkout to generate a lockfile for the current platform.

## Placeholder state — read before editing content

**The portfolio is intentionally unfinished.** The remaining `TODO` markers are scaffolding for
prose that only the repo owner can write: the four module reflections, the Home welcome synthesis,
the style-guide principles, and the professional bio. Each callout quotes the exact Module 5
assignment prompt for its section. The owner wrote these sections themselves; only the Bio is a Claude draft, written at their request for them to edit. They render as loud orange
dashed `.todo` callouts on the page, by design, so none ships unnoticed.

**Do not invent this content.** It is the owner's actual coursework, academic history, and personal
contact details — fabricating it would defeat the assignment and misrepresent them. Scaffolding and
structure are fair game; the prose inside a `.todo` callout is not.

The gate before the live URL is submitted:

```bash
grep -rn "TODO" docs --exclude-dir=_site    # must return nothing
```

`docs/assets/main.scss` is deliberately worded to avoid the literal string `TODO` (its comments say
"placeholder callouts" instead) so it never false-positives in that grep. Keep it that way.

`docs/_config.yml` `title`, `author`, and the public email (`digmz742@gmail.com`) were confirmed by
the owner. The GitHub Pages source also needs confirming as `main` / `/docs` in repo settings.

## Architecture

**`docs/` is the site root.** Edit `docs/_config.yml`. The repo-root `_config.yml` is dead leftover
from an earlier serve-from-root setup; it names a different theme (`jekyll-theme-minimal`) and is
not read by the `docs/` build, so changing it has no effect on the site.

### Navigation is the main custom machinery

Navigation comes from **`docs/_data/nav.yml`** — an ordered list of `title`/`url` entries, where an
entry with a `children:` list renders as a dropdown.

**Why this exists:** minima 2.5.1's own `header.html` renders a *flat* nav by looping `site.pages`,
with no nested or dropdown support. The assignment needs Modules 1–4 as sub-tabs, so
`docs/_includes/header.html` overrides the theme's include entirely. Consequences:

- **Adding a page means adding it to `nav.yml`**, not just creating the file. A new page with no
  `nav.yml` entry builds fine and is simply unreachable from the nav.
- `_config.yml`'s `header_pages` does nothing here. Don't try to fix nav through it.
- Nav order is explicit in `nav.yml`, not alphabetical.

The dropdown is a real `<button aria-expanded aria-controls>`, not a hover menu (hover fails on
touch and for keyboard users). `docs/assets/nav.js` adds click-to-toggle, Escape to close, and
click-outside to close; it marks each parent `.js-dropdown` so the CSS `:hover`/`:focus-within`
fallback applies only when JS has *not* loaded. On mobile everything flattens into minima's
CSS-only `#nav-trigger` checkbox drawer. The active page gets `aria-current="page"`, and a parent
whose child is active gets `.page-link--current-section`.

### Theme overriding

The site uses `minima` 2.5.1 from the `github-pages` gem but overrides parts of it locally:

- `docs/_layouts/default.html` replaces minima's `default` layout. It uses minima's own
  `head.html` and `footer.html`, but **its own `header.html`** (see above). It also adds a
  skip-link targeting `#main-content` on `<main>`, and loads `assets/nav.js`.
- `docs/assets/main.scss` opens with empty front matter (`---` / `---`), which is what makes Jekyll
  process it, then `@import "minima"`. That import gives the file minima's Sass variables and
  mixins — `$brand-color`, `$grey-color-light`, `$grey-color-dark`, `$spacing-unit`, `$on-palm`,
  `media-query`. Use those instead of hardcoding values.

### Pages

Eight pages, all `layout: page` (minima's) with an explicit `permalink`:

| File | URL |
| --- | --- |
| `docs/index.md` | `/` (Home / Welcome) |
| `docs/modules/index.md` | `/modules/` (overview) |
| `docs/modules/module-1.md` … `module-4.md` | `/modules/module-N/` |
| `docs/style-guide.md` | `/style-guide/` |
| `docs/bio.md` | `/bio/` |

Each module page carries a **`summary:`** front-matter key. The card grids on Home and the Modules
overview read it via `site.pages | where: "url", child.url`, falling back to generic text when it's
absent — so a module's card description is edited in that page's front matter, not in the grid markup.

### Data-driven content

- `docs/_data/nav.yml` — navigation (above).
- `docs/_data/repos.yml` — the Home projects grid (`name`/`url`/`description` per entry), looped in
  `docs/index.md`. Featuring a project means adding a YAML entry, no markup change.

Both grids share one card pattern: `.card-grid` / `.card` / `.card__title` / `.card__description`.

### Artifact embeds

`docs/_includes/embed.html` takes `src` and `title` and renders an `<iframe>` plus an
**always-visible download link**:

```liquid
{% include embed.html src="/assets/docs/module-1.pdf" title="Module 1: Technical Definition" %}
```

The visible link is the accessible fallback — some browsers and most mobile devices refuse to render
inline PDFs, and an iframe alone would silently show nothing. Keep it outside the frame.

PDFs go in `docs/assets/docs/`, images in `docs/assets/images/`. Both directories hold a `README.md`
that is listed under `exclude:` in `_config.yml` so Jekyll doesn't render them as pages. Committing
artifacts to the repo is deliberate: it avoids the broken Google Drive sharing permissions the
assignment's checklist warns about.

### Dark mode

One `@media (prefers-color-scheme: dark)` block at the end of `main.scss` re-declares colors for
minima's chrome and every custom component. There's no toggle and no JS. **A new component needs its
dark colors added to that block too**, or it will stay light-on-dark.

That block defines `$dark-brand: lighten($brand-color, 20%)` — minima's default `$brand-color`
(`#2a7ae2`) does not clear 4.5:1 contrast on the dark background. Use `$dark-brand` for links and
accents inside the dark block.

`docs/_site/` is generated output (gitignored). Never edit it.

## Accessibility (graded — don't regress these)

- The skip-link and `<main id="main-content">` pairing in `default.html`.
- `aria-current="page"` on the active nav link; `aria-expanded`/`aria-controls` on the dropdown button.
- The shared `:focus-visible` outline rule — every interactive element must show a visible focus ring.
- Real `alt` text on every image. The Home page currently uses an inline `<svg role="img"
  aria-label="…">` placeholder rather than an `<img>` pointing at a missing file, specifically so
  nothing 404s; replacing it with a real `<img>` means writing real alt text.
- `img { max-width: 100% }` and `.table-scroll` for overflow — the page body must never scroll
  horizontally.
- Instructions for the owner live in visible `.todo` callouts, not HTML comments. HTML comments pass
  through Jekyll into the output, so an example `<img>` inside one gets parsed by the browser and
  fetches a 404. Put example markup in an indented code block instead.

## Conventions

- BEM class names (`.card__title`, `.nav-list__item--has-children`) are the contract between
  includes, SCSS, and JS. Renaming one means updating all three.
- `nav.js` is vanilla browser JS with no dependencies — keep it that way, and keep the no-JS
  fallback working.
- Markdown inside a raw HTML block needs `markdown="1"` on the element (kramdown), which is why the
  `.todo` divs carry it.
- Use `{% raw %}` around Liquid that should display literally rather than execute (the module pages
  show copy-pasteable `{% include %}` snippets this way).

## Removed content and leftovers

- **Side games and blog were removed on purpose.** The game source (Tetris, tic-tac-toe markup, JS,
  and the pre-restructure `main.scss`) is preserved in `.archive-games/` at the repo root, which is
  gitignored. If those files seem missing, they were removed deliberately — not lost.
- **`.claude/worktrees/claude-md-docs/` and branch `worktree-claude-md-docs`** contain only an
  earlier version of this file, superseded by this one, plus a stale checkout of the pre-restructure
  site. They can be removed once no session is using that worktree:
  `git worktree remove --force .claude/worktrees/claude-md-docs && git branch -D worktree-claude-md-docs`
- **An empty `feed.xml` is still generated**, because the `github-pages` gem bundles `jekyll-feed`
  and a local `plugins:` setting cannot override it. It has zero entries and is only referenced by
  an inert `<link rel="alternate">` in `<head>`, so it is left alone rather than fought with.
