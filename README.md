[README.md](https://github.com/user-attachments/files/36782447/README.md)
# Orbit Dodge — Singularity Edition

A fast-paced, zero-dependency **2-ring cosmic arcade dodge game** built with vanilla HTML5 Canvas, CSS3, and procedural Web Audio—packaged as an installable, offline-capable **Progressive Web App (PWA)** for mobile and desktop.

## Highlights

- **6 Game Modes**:
  - **Sector Campaign**: Two-selector gauntlet spanning 5 modes × 15 escalating levels each with 3-star objectives.
  - **Classic**: Pure endless two-ring orbital survival.
  - **Titan Slayer**: Boss battles with rotating armor plates and railgun lock-on zones.
  - **Chroma Shatter**: Match and shatter walls across 6 randomized high-contrast color palettes, paired with non-color shape/line cues (**Inner `◆` solid**, **Outer `▲` dashed**).
  - **Dual-Core**: Control two tethered orbs simultaneously across opposing rings.
  - **Orbit Hunter**: Wave-based combat featuring 4 distinct Rogue Drone classes.
- **10 Audio-Reactive Cosmic Biomes**: Real-time Web Audio FFT reactivity driving radial spectrum halos, biome particles, additive neon bloom, tapered plasma trails, and electric near-miss graze arcs.
- **18 Procedural OST Soundtracks**: Built-in Web Audio synth engines that rotate automatically during longer runs, paired with custom **Waterdrop & Kalimba** movement/pickup SFX and **Warm Analog 808** hazard impacts.
- **Hangar Economy**: Earn Stardust (`✦`) to unlock upgrades, **6 Orb Skins**, and **6 living audio-reactive Core Skins** (plus Daily Trials, Missions, Trophies, and Mystery Chests).
- **Accessibility & Polish**: Skippable first-run practice tutorial, visible keyboard focus (`:focus-visible`), **Reduced Motion** toggle, and non-color Chroma cues.
- **Installable Offline PWA**: Includes `manifest.json`, `sw.js`, and custom app icons for Android, iOS, and desktop.

## Controls

| Action | Touch / Mouse | Keyboard |
| :--- | :--- | :--- |
| **Swap Rings** | Tap / Click anywhere | `Space`, `↑`, or `↓` |
| **Pause / Resume** | Top-right `⏸` button | `P` or `Esc` |

## Run Locally

No build step or dependencies required—serve the folder with any static HTTP server:

```bash
# Python
python -m http.server 8080

# or Node.js
npx serve . -l 8080
```

Then open `http://localhost:8080` in your browser.

## Deploy to GitHub Pages (PWA / Mobile Install)

1. Push all files (`index.html`, `style.css`, `game.js`, `manifest.json`, `sw.js`, and `icons/`) to a public GitHub repository.
2. Go to **Settings → Pages**, set **Branch** to `main` and folder to `/ (root)`, and click **Save**.
3. Open your live `https://<username>.github.io/<repo>/` URL on your phone:
   - **Android (Chrome/Edge)**: Tap **Install App** on the start screen.
   - **iOS (Safari)**: Tap **Share → Add to Home Screen**.

## Project Structure

```text
├── index.html       # App shell, HUD, overlays, and PWA metadata
├── style.css        # Responsive glassmorphism UI, animations, and accessibility styles
├── game.js          # Canvas renderer, 6 game modes, 18-track Web Audio synth, and PWA hooks
├── manifest.json    # Web App Manifest for standalone mobile install
├── sw.js            # Offline-capable Service Worker (network-first core, cache-first icons)
└── icons/           # SVG & PNG app icons (180px, 192px, 512px, maskable)
```
