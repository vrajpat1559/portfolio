# Personal Portfolio

Source for https://vrajpat1559.github.io/portfolio/

A static, single-page site. No framework, no build step, no dependencies: `index.html` holds the
layout, styles, and script, and `projects.js` holds all of the content.

## Editing content

Everything shown on the page comes from `projects.js`:

- `PROFILE`: name, headline, bio, location, email, links.
- `PROJECTS`: one object per project. A commented template sits at the bottom of the array.
- `SKILL_GROUPS`: the rows of the Toolbox.

Project fields:

| field         | notes |
|---------------|-------|
| `repo`        | `"owner/name"` on GitHub, or `null`. The daily sync reads commits and progress from it. |
| `pin`         | Optional. Lowest number shows first. Unpinned projects follow, in-progress before completed. |
| `start`/`end` | `"YYYY-MM-DD"`. `end` is `null` while the work is ongoing. |
| `status`      | `"in-progress"`, `"completed"`, or `"planned"`. Planned projects are hidden on the site. |
| `progress`    | `{ value, basis }`. The bar on the card, and the line under it saying where the number comes from. |
| `summary`     | The short text on the card. |
| `description`, `highlights`, `milestones` | Shown when "Read the write-up" is opened. |
| `tech`        | The line under the title. |
| `links`       | `{ label, url }` pairs shown on the card. |

A project card can be linked directly, already open: `index.html#p-<id>`.

## How progress stays current

A scheduled task runs each morning, reads every project's GitHub repo, and updates `projects.js`:

- new commits become dated entries in the project's log;
- the progress value is recomputed from the repo's `PROGRESS.md` checklist, or a roadmap table in
  its README, or its GitHub milestones;
- a planned project becomes in-progress, and so appears on the site, once its repo has real commits.

Pushing to `main` redeploys the site through GitHub Pages.

## Running it locally

Open `index.html` in a browser. Or serve the folder:

```powershell
powershell -ExecutionPolicy Bypass -File serve.ps1
```

then visit http://localhost:8765.

## Other notes

- Light and dark themes. The toggle in the nav remembers the choice; a first visit follows the system setting.
- Animations are switched off for visitors who ask their system for reduced motion.
- Earlier designs are kept on the `old-designs` branch.
