# Astro Hello World Starter

A clean Astro starter for small websites. It keeps the reusable project tooling
from the original site while replacing niche content with neutral placeholder
pages and services.

## Project Structure

Key folders and files:

```text
/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   └── app.css
│   ├── components/
│   │   ├── Footer.astro
│   │   └── Navbar.astro
│   ├── content/
│   │   ├── services/
│   │   └── site/
│   ├── layouts/
│   │   └── Layout.astro
│   └── pages/
│       ├── about.astro
│       ├── contact.astro
│       ├── index.astro
│       └── services/
└── package.json
```

## Routes

- `/`
- `/about`
- `/contact`
- `/services`
- `/services/[slug]`

## Commands

| Command           | Action                                      |
| :---------------- | :------------------------------------------ |
| `bun install`     | Installs dependencies                       |
| `bun dev`         | Starts local dev server at `localhost:4321` |
| `bun build`       | Builds the production site to `./dist/`     |
| `bun preview`     | Previews the build locally                  |
| `bun astro check` | Runs Astro diagnostics                      |
| `bun deploy`      | Builds and deploys `dist` with Wrangler     |

## Customizing

Update `src/content/site/site.json` for site-wide metadata. Add, remove, or edit
service markdown files in `src/content/services/` to change the service listing
and generated detail pages.
