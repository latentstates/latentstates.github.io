# Latent States site (Astro prototype)

A rebuild of latentstates.org for review. **It is not live.** The public site is still
the hand-written HTML in the folder above, and `_config.yml` keeps this folder out of it.

```bash
npm install
npm run dev            # http://localhost:4321
npm run build          # dist/
npm run build:preview  # dist/ with relative links, for a private preview
```

## Where things are

| What | Where |
|:--|:--|
| Every project: summary, text, dates, credits | `src/data/projects.ts` |
| Home and About | `src/pages/index.astro`, `src/pages/about.astro` |
| Latent Space I | `src/pages/ls1.astro` |
| Simple page used by all other projects | `src/pages/[slug].astro` |
| Colours, type and shared styles | `src/styles/global.css` |

People are named only in the credits of the projects they worked on. Do not publish
visitors' names or conversations.

To write a full page for a project, add `src/pages/<slug>.astro` and add its slug to
`ownPage` in `[slug].astro`. Set `reviewed: true` in the data to remove the draft label
from a simple page. Amber dashed labels mark wording that is still to be decided.
