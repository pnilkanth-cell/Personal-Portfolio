# Nilkanth Patil - Portfolio (Portfolio Fest 2K26)

A personal developer portfolio built from scratch with plain HTML, CSS and JavaScript.
No frameworks, no build step, no installs.

## Run it on your computer

1. Unzip the folder.
2. Open it in VS Code (File > Open Folder).
3. Install the **Live Server** extension, then right-click `index.html` > **Open with Live Server**.

(You can also double-click `index.html`. It works, but Live Server refreshes the page for you when you save.)

## Folder guide

| File or folder | What it does |
|---|---|
| `index.html` | All the content: every section of the page |
| `css/base.css` | Colours, fonts, text sizes (change the look here first) |
| `css/layout.css` | How sections and grids are arranged |
| `css/components.css` | How each piece looks: header, buttons, cards, footer |
| `js/main.js` | Mobile menu and the highlighted nav link |
| `assets/fonts/` | The two fonts, stored locally so the site needs no internet fonts |
| `assets/images/favicon.svg` | The small icon in the browser tab |

## Files you can replace

- **Resume:** `assets/docs/Nilkanth_Patil_Resume.pdf` (replace the file, keep the same name).
- **Photo:** `assets/images/nilkanth.jpg` (portrait, 640 x 800 px).
- **Certificates:** `assets/certificates/` (one PDF per achievement card).

After replacing any file, click its button on the page once to check that it opens.

## Other things you can edit

- **New skills**: search `HOW TO ADD A SKILL LATER`.
- **New achievements**: search `HOW TO ADD AN ACHIEVEMENT LATER`.

## Put it online (GitHub Pages)

1. On github.com, create a new **public** repository, for example `portfolio`.
2. In the folder, run:
   ```
   git init
   git add .
   git commit -m "Add portfolio website"
   git branch -M main
   git remote add origin https://github.com/pnilkanth-cell/portfolio.git
   git push -u origin main
   ```
3. On GitHub open **Settings > Pages**. Under "Build and deployment" choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
4. After about a minute your site is live at `https://pnilkanth-cell.github.io/portfolio/`.
5. Open that link on your phone and your computer, then submit it in the official Google Form.

## Credits

- Fonts: Bricolage Grotesque and JetBrains Mono (SIL Open Font License 1.1).
- Icons: Bootstrap Icons (MIT licence).
