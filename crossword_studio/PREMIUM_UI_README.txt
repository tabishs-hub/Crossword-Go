PREMIUM UI LAYER
New files: premium.css, premium.js, icon.svg, manifest.webmanifest, sw.js
- One bottom navigation with SVG icons on every page (Home, Quests, Play, Heroes, Profile)
- Redesigned home: currency chips, rank card, glowing Start button, fixed "Silver0 RP" text bug
- Redesigned play screen: compact top bar with icon buttons + overflow menu, slim companion strip,
  grid auto-fits the phone width, fixed keyboard, no horizontal overflow
- Puzzle-complete celebration: stars, stats, confetti, Next Level and Share buttons
- Installable PWA (manifest + service worker), favicon, meta tags
- Fonts: Baloo 2 + Nunito from Google Fonts (needs internet; falls back to system fonts offline)
Game rules, economy and saves are unchanged. Open index.html (or serve the folder over http to enable the service worker).

THEME SYSTEM (themes.css)
- Six themes (Sky, Lavender, Mint, Peach, Ocean, Midnight). Each defines one token set; every surface, text, button, grid cell and keyboard key reads those tokens.
- The page background now follows the chosen theme on EVERY page (old per-page backgrounds no longer override it).
- Midnight is a real dark theme (dark cards, light text) and is no longer reset to Sky on page load (removed in app.js).
- Verified with an automated contrast audit across 7 pages x 6 themes.
