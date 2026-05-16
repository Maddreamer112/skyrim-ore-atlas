# Skyrim Ore Mining Atlas

Interactive map showing all ore vein & mine locations across Skyrim.

## Files

```
skyrim-ore-atlas/
├── public/
│   ├── index.html      ← Main app
│   ├── data.js         ← All 42 ore locations (coordinates + tips)
│   ├── atlas.js        ← Pan/zoom engine + UI logic
│   └── skyrim-map.jpg  ← Your Skyrim screenshot (1920×1140)
└── vercel.json         ← Vercel deployment config
```

## Deploy to Vercel

### Option 1 — Vercel CLI (fastest)
```bash
npm i -g vercel
cd skyrim-ore-atlas
vercel
```
Follow the prompts. Done — you'll get a live URL.

### Option 2 — Vercel Dashboard (drag & drop)
1. Go to https://vercel.com/new
2. Drag the entire `skyrim-ore-atlas` folder onto the page
3. Click Deploy

### Option 3 — GitHub
1. Push this folder to a GitHub repo
2. Import it at https://vercel.com/new
3. Framework Preset: **Other**
4. Root Directory: leave blank (or set to `/`)
5. Click Deploy

## Features
- **Drag to pan**, scroll/pinch to zoom
- **42 ore locations** — Gold, Silver, Orichalcum, Moonstone, Malachite, Quicksilver, Ebony
- Click markers → full details (tip, vein count, respawn, hold)
- Filter by ore type — toggle individual or all
- Hover tooltips on map
- Right panel location list
- Keyboard: `+`/`-` zoom, `0` reset, `Esc` deselect
- Touch/pinch-zoom support

## Ore Counts
| Ore         | Sites | Best Location             |
|-------------|-------|---------------------------|
| Gold        | 5     | Kolskeggr Mine (17 veins) |
| Silver      | 5     | Sanuarach Mine (6 veins)  |
| Orichalcum  | 5     | Bilegulch Mine (6 veins)  |
| Moonstone   | 8     | Mzulft (7 veins)          |
| Malachite   | 5     | Steamscorch Mine (5 veins)|
| Quicksilver | 5     | Quicksilver Mine (5 veins)|
| Ebony       | 9     | Gloombound Mine (16 veins)|

Data sourced from UESP Wiki & Elder Scrolls Fandom Wiki.
