# Praveen Joel P — Video Editor Portfolio

Modern, cinematic portfolio built with React, Vite, Tailwind CSS, Framer Motion, and Lenis smooth scroll.

## Local Development

```bash
npm install
npm run dev
```

## Build for Production

```bash
npm run build
npm run preview
```

## How to Add or Replace a Video

All source files live untouched in `C:\new portfolio`. The website serves web-optimized assets from `/public/videos`, `/public/posters`, and `/public/previews`.

1. Drop your new source `.mp4` / `.mov` into one of the 3 source folders in `C:\new portfolio`:
   - `AI video and animation` (`section: "ai-video-animation"`)
   - `automated video` (`section: "automated-video"`)
   - `Reels & Ads` (`section: "reels-ads"`)
2. Open `scripts/video-manifest.json` and add (or update) an entry under `"videos"`:
   ```json
   {
     "id": "reels-ads-09",
     "section": "reels-ads",
     "sourceFile": "YOUR_SOURCE_FILENAME.mp4",
     "title": "Short Descriptive Title (used for alt text / SEO only)",
     "description": "One-line summary of the edit.",
     "tools": ["Premiere Pro", "After Effects"],
     "score": 9.0,
     "featured": true,
     "posterTime": 4.5,
     "previewStart": 2.0,
     "previewDuration": 5
   }
   ```
   - Set `"isHero": true` on whichever video you want as the muted Hero background (e.g., when you add a dedicated showreel).
3. Run the FFmpeg pipeline (requires `ffmpeg` and `ffprobe` on `PATH`):
   ```bash
   npm run process-videos
   ```
   Pass `-- --force` to re-encode existing outputs:
   ```bash
   npm run process-videos -- --force
   ```
   This automatically generates:
   - Web H.264 MP4 (`max 1080p`, `~2.6 Mbps`, `+faststart`) -> `/public/videos/<section>/<id>.mp4`
   - WebP poster -> `/public/posters/<section>/<id>.webp`
   - 5-second muted hover preview -> `/public/previews/<section>/<id>-preview.mp4`
   - Updated metadata -> `src/data/videos.json`

## Updating Links, Stats, Bio & Contact Form

- Edit `src/data/site.json` to update:
  - `driveUrl` (used across all 3 `"View more work on Google Drive"` buttons, Contact, and Footer)
  - `stats` (animated counters in the Stats Strip)
  - `contact.formspreeEndpoint` (paste a Formspree URL to submit directly, or leave `""` to use the `mailto:` fallback)
