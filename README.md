# Favour Atane — Portfolio

Static site, no build step. Three pages: `index.html` (home), `analytics.html`, `ai-automation.html`, sharing `styles.css` and `script.js`.

## Add your photo

Open `index.html` and find this block in the hero:

```html
<!-- Swap this block for <img src="assets/favour.jpg" alt="Favour Atane"> once a photo is added -->
<div class="portrait-monogram">FA</div>
```

Create an `assets` folder, drop your photo in as `favour.jpg`, and replace the two lines above with:

```html
<img src="assets/favour.jpg" alt="Favour Atane">
```

## Deploy to Vercel

**Option A — no terminal, drag and drop**
1. Go to vercel.com and sign in (GitHub login is easiest).
2. Click "Add New… → Project", then choose "Deploy without Git" / drag-and-drop when prompted.
3. Drag this whole folder in. Vercel detects it as a static site automatically, no config needed.

**Option B — Vercel CLI**
```
npm install -g vercel
cd path/to/this/folder
vercel
```
Follow the prompts (link or create a project, keep defaults). It'll give you a live URL immediately, and a production one after `vercel --prod`.

**Option C — GitHub + Vercel (best for updating later)**
1. Push this folder to a new GitHub repo.
2. In Vercel, "Add New… → Project", import that repo.
3. Framework preset: "Other" (static). No build command needed.
4. Every push to `main` auto-redeploys.

## Editing content later

- Project write-ups live directly in `analytics.html` and `ai-automation.html` inside `<div class="project">` blocks — copy an existing block and edit the text to add a new project.
- Colors, fonts, and spacing are all defined once at the top of `styles.css` under `:root`, change a value there and it updates everywhere.
