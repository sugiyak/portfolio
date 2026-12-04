# Kei Sugiyama – Portfolio

A static, retro-RPG style portfolio page: a blob character whose eyes follow your cursor, a WORKS menu that expands to show each project, and a profile/links panel.

Plain HTML, CSS and JavaScript – no build step.

## Run locally

```bash
python3 -m http.server 8123
```

Then open http://localhost:8123.

## Edit content

- Projects: the `projects` array at the top of `script.js` (screenshots live in `images/`).
- Profile text and links: `index.html`.

## Deploy to GitHub Pages

Settings → Pages → Source: "Deploy from a branch" → `main` / `(root)`.
The site will be served at https://sugiyak.github.io/portfolio/.
