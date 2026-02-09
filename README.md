# MyKaraoke.Video

Create and share karaoke videos. Upload any video, add synchronized lyrics, apply karaoke effects, and export your performances.

## Features

- **Video Upload** – Drag & drop or browse for MP4, WebM, MOV
- **Lyrics Editor** – Paste lyrics, sync with timestamps, LRC format support
- **Karaoke Player** – Video playback with real-time lyric highlighting
- **Effects Panel** – Vocal removal, key change, tempo, reverb (placeholders for FFmpeg integration)

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── upload/     # Video upload endpoint
│   │   └── process/    # Video processing pipeline
│   ├── dashboard/      # Project management
│   ├── editor/         # Lyrics & effects editor
│   ├── player/         # Karaoke player view
│   └── page.tsx        # Home page
├── components/
│   ├── VideoUploader/
│   ├── LyricsEditor/
│   ├── KaraokePlayer/
│   └── EffectsPanel/
└── lib/
    ├── lyrics-parser/  # LRC parsing, WebVTT export
    └── video-processing/
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## Tech Stack

- **Next.js 16** – App Router, TypeScript, Tailwind CSS
- **@ffmpeg/ffmpeg** – Client-side video/audio processing (to be wired)
- **lrc-parser** – LRC lyrics format parsing
- **howler** – Audio playback

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
