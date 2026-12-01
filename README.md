# A Garden of Lilies for My Lily

A personal, romantic, static birthday website dedicated to **Arundathi** — built with pure HTML5, CSS3, and vanilla JavaScript. No frameworks, no build tools, and 100% compatible with local viewing and GitHub Pages.

---

## Project Structure

```text
birthday-garden/
├── index.html
├── style.css
├── script.js
├── README.md
└── assets/
    ├── photos/
    │   ├── photo-01.jpg
    │   ├── photo-02.jpg
    │   ├── photo-03.jpg
    │   ├── photo-04.jpg
    │   ├── photo-05.jpg
    │   ├── photo-06.jpg
    │   ├── photo-07.jpg
    │   ├── photo-08.jpg
    │   ├── photo-09.jpg
    │   └── photo-10.jpg
    ├── music/
    │   └── our-song.mp3
    └── images/
        └── lily-decoration.png
```

---

## 1. Adding Your Photographs

Copy your 10 photos into `assets/photos/` using these exact filenames:

1. `photo-01.jpg` — *Adventurous for me*
2. `photo-02.jpg` — *Something new and mundane*
3. `photo-03.jpg` — *I became the constable*
4. `photo-04.jpg` — *Sit still and be cute*
5. `photo-05.jpg` — *New world*
6. `photo-06.jpg` — *Big day*
7. `photo-07.jpg` — *The prettier lily*
8. `photo-08.jpg` — *The escape*
9. `photo-09.jpg` — *Presence*
10. `photo-10.jpg` — *The prettiest lily*

**Notes:**
- Both `.jpg` and `.jpeg` (as well as `.png` and `.webp`) are automatically detected and supported — the gallery matches your files and preserves each photograph's original aspect ratio without cropping.
- Missing photos never break the layout — each frame displays a delicate white lily botanical placeholder with its caption and subtitle until the corresponding photo is added.
- Keep filenames lowercase (`photo-01.jpg` / `photo-01.jpeg`, etc.) for case-sensitive servers like GitHub Pages.
- For fast mobile loading, resizing large phone photos to roughly `1200–1800px` wide is recommended.

---

## 2. Adding Background Music

1. Choose an MP3 song and rename it to `our-song.mp3`.
2. Place it inside `assets/music/our-song.mp3`.
3. The floating music player will appear in the bottom-left corner once you enter the garden. It never autoplays and includes play/pause, mute, and volume controls.
4. If `our-song.mp3` is not present, the player gracefully falls back to a quiet note without showing broken controls.

---

## 3. Customizing the Letter, Captions, and Reasons

Open `script.js` and look at the `GARDEN_CONFIG` block at the very top of the file:

- **`GARDEN_CONFIG.letter`**: Each string in the array is one paragraph of the birthday letter. Use `\n` inside a string for a line break (such as the sign-off).
- **`GARDEN_CONFIG.memories`**: Edit `caption` or `subtitle` for any of the 10 memories (keep `filename` and `src` unchanged if using `photo-01.jpg`–`photo-10.jpg`).
- **`GARDEN_CONFIG.reasons`**: Add, remove, or edit the items in "Things I Love About You".
- **`GARDEN_CONFIG.music`**: Customize the caption displayed on the music player.

To edit titles, welcome text, surprise card messages, or closing notes, edit `index.html` directly.

---

## 4. Previewing Locally

You can open `index.html` directly in your browser, or run a lightweight local static server from inside `birthday-garden/`:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

---

## 5. Deploying to GitHub Pages

All file paths in this project are **relative** (no leading `/`), so the site works both at a custom domain root and in a GitHub repository subdirectory (such as `https://username.github.io/a-garden-for-arundathi/`).

### Option A: Upload via GitHub Web UI

1. Create a new repository on GitHub (for example, `garden-of-lilies`).
2. Open the `birthday-garden/` folder on your computer.
3. Upload the **contents inside** `birthday-garden/` (`index.html`, `style.css`, `script.js`, `README.md`, and the `assets/` folder) directly into the root of the GitHub repository so `index.html` sits at the repository root.
4. Commit the files to the `main` branch.

### Option B: Push via Git CLI

From inside the `birthday-garden/` folder:

```bash
git init
git add .
git commit -m "Plant A Garden of Lilies for Arundathi"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
git push -u origin main
```

### Enable GitHub Pages

1. Open your repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment → Source**, choose **Deploy from a branch**.
4. Under **Branch**, select **main** and **/ (root)**, then click **Save**.
5. Wait 1–2 minutes for GitHub Pages to build. Your live link will appear at the top of the **Pages** settings page.
