# Rin's late bus home: a paper journey map

An interactive pop-up paper town for a human-centered design class (DGMD E-59). It walks through one rider's evening bus trip home in five stages. Each stage shows what Rin **does**, **thinks** and **feels**, a **bright spot** in the experience, and an idea to **make it even better**, plus a line showing how Rin feels across the trip.

**Live demo:** _add your Vercel link here_

Built with [Papercraft](https://github.com/xikhar/papercraft) by Shikhar (@xikhar).

## The five stages

| # | Stage | Time | Rin feels |
|---|-------|------|-----------|
| 1 | Leave class | 8:12 pm | Proud |
| 2 | Stroll to the stop | 8:14 pm | Calm and alert |
| 3 | Wait at the stop | 8:16 to 8:19 pm | Connected |
| 4 | Board the bus | 8:19 pm | Delighted |
| 5 | Home | 8:38 pm | Happy |

## How to use it

- **Next stage / Back**, or the Right and Left arrow keys (Space also moves forward)
- **Numbered buttons** jump straight to a stage
- **Overview** (or the `O` key) shows the whole map with every stage folded up
- **Drag** on the scene to look around a little
- Paper sounds play only after your first click or key press

## Run it on your own computer

The page is several JavaScript files that load each other, so opening `index.html` directly leaves the scene blank. Serve the folder with a small local web server instead:

```bash
# Mac
python3 -m http.server 8000

# Windows
py -m http.server 8000
```

Then open <http://localhost:8000> in Chrome, Edge, Firefox or Safari. You need an internet connection, because the 3D library loads from the web. Press `Ctrl + C` in the terminal to stop the server.

If you use VS Code, you can instead install the **Live Server** extension, right-click `index.html` and choose **Open with Live Server**.

## Deploy to Vercel

This is a static site with no build step.

1. In Vercel, choose **Add New... > Project** and import this repository.
2. Set **Framework Preset** to **Other**.
3. Leave the build command and output directory empty, then click **Deploy**.

Every push to the main branch updates the live site.

## Files

```
index.html        page layout, side panel and styles
scene.js          the paper town, the five stages and the walkthrough
harness.js        Papercraft's pop-up scene harness (lights, folds, camera)
lib/              Papercraft's paper drawing, 3D, motion, life and sound kits
README.txt        plain-text setup guide
```

## Requirements

A browser with WebGL turned on (any recent desktop browser) and an internet connection.

## Credits

- Built with [Papercraft](https://github.com/xikhar/papercraft) by Shikhar ([@xikhar](https://github.com/xikhar)), an open-source kit under the MIT license (see `LICENSE-papercraft.txt`)
- 3D rendering by [three.js](https://threejs.org/)
