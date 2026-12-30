# Updating the portfolio

How to change the content of the site and publish it. For setup and an overview of the files, see the [README](README.md).

## Common changes

| To change | Edit |
|---|---|
| Name, email, social links, college | `personal` in `src/data.js` |
| Projects | `projects` in `src/data.js` (see below) |
| Skills | `skillGroups` in `src/data.js` |
| Hackathon results | `highlights` in `src/data.js` |
| McKinsey Forward band | `Achievements` in `src/App.jsx` |
| Resume | Replace `public/Lakshya_Gupta_Resume.pdf`, keeping the same file name |
| Site address in search results and link previews | `index.html` (5 places) |

## Add a project

1. **Add the project to `projects` in `src/data.js`.** Copy an existing entry and give it a new `id` and the next `number`. `live` is optional. `filter` must be one of the ids in `projectFilters`: `ai`, `cloud`, `fullstack` or `security`.
2. **Add its illustration in `src/ProjectVisuals.jsx`.** Create a component and add a `case` for the new `id`. Without one, the card's picture area stays empty.
3. **Add its stop in the 3D world.** Add an entry with the same `id` to `landmarks` in `src/World.jsx`, at a `position` that doesn't overlap another landmark.

Project counts and filter totals update by themselves. To show a project as the large card at the top, set `featured: true` on it and remove it from the current one.

## Feature a hackathon result

Set `featured: true` on an entry in `highlights`. A featured result also needs `placed` (your rank) and `field` (the number of teams), which draw its rank bar.

## Check and publish

1. Create a branch:

```bash
git switch -c my-change
```

2. Preview the site while you edit, on both a wide and a narrow window:

```bash
npm run dev
```

3. Make sure the production build works:

```bash
npm run build
```

4. Commit, push the branch and open a pull request. Merging it into `main` publishes the site on Vercel.
