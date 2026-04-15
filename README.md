# React Video Player App

Fully functional custom video player built with React 18, Vite, Tailwind CSS, Lucide icons, and the HTML5 Video API.

## Features

- Custom controls: play/pause, seek +/- 5s, timeline scrubber, volume slider, mute.
- Time display using `MM:SS` formatter.
- Playback speed selector (`0.5x`, `1x`, `1.5x`, `2x`).
- Fullscreen and Picture-in-Picture support.
- Auto-hide controls after 3 seconds of inactivity.
- Buffering spinner while waiting for media.
- Playlist with active-item highlight and instant source switching.
- Captions from `.vtt` track with subtitles on/off toggle.
- Thumbnail time preview while hovering on seek bar.
- Last playback position persistence per video in `localStorage`.
- Responsive dark UI with accessibility labels and visible focus styles.

## Screenshots

Add screenshots in this section after running the app (for example: `docs/player-main.png`, `docs/mobile-view.png`).

## Tech Stack

- React 18 + Vite
- Tailwind CSS
- Lucide React
- HTML5 Video API
- React Context API + custom hooks

## Project Setup

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

## Build For Deployment

```bash
npm run build
```

Vite generates deploy-ready static files in `dist/` (compatible with Vercel and Netlify).

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| Space | Play / Pause |
| → / ← | Seek ±5 seconds |
| ↑ / ↓ | Volume ±10% |
| M | Toggle Mute |
| F | Toggle Fullscreen |
| P | Picture-in-Picture |
