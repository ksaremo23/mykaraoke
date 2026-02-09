"use client";

import { useState } from "react";
import Link from "next/link";
import { LyricsEditor, type LyricLine } from "@/components/LyricsEditor";
import { KaraokePlayer } from "@/components/KaraokePlayer";
import { EffectsPanel } from "@/components/EffectsPanel";

export default function EditorPage() {
  const [lyrics, setLyrics] = useState<LyricLine[]>([]);
  const [mediaUrl, setMediaUrl] = useState<string | null>(null);
  const [mediaType, setMediaType] = useState<"video" | "audio">("video");
  const [scrubTime, setScrubTime] = useState(0);

  return (
    <main className="min-h-screen bg-gradient-to-b from-rose-950 via-rose-950 to-indigo-950">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <nav className="mb-12 flex items-center gap-6">
          <Link href="/" className="text-rose-300/80 hover:text-rose-200">
            ← Home
          </Link>
          <h1 className="text-xl font-semibold text-rose-100">
            Lyrics & Effects Editor
          </h1>
        </nav>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-8">
            <section>
              <h2 className="mb-4 text-lg font-medium text-rose-200">
                Karaoke Player
              </h2>
              <KaraokePlayer mediaUrl={mediaUrl} mediaType={mediaType} lyrics={lyrics} />
              <p className="mt-2 text-sm text-rose-400/60">
                Add a video or audio via the upload section on the home page.
              </p>
            </section>
            <section>
              <h2 className="mb-4 text-lg font-medium text-rose-200">
                Lyrics Editor
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-rose-400/80">
                    Timeline scrubber (for setting timestamps): {scrubTime.toFixed(1)}s
                  </label>
                  <input
                    type="range"
                    min={0}
                    max={120}
                    step={0.5}
                    value={scrubTime}
                    onChange={(e) => setScrubTime(Number(e.target.value))}
                    className="mt-1 w-full accent-rose-500"
                  />
                </div>
                <LyricsEditor
                  lyrics={lyrics}
                  onLyricsChange={setLyrics}
                  currentTime={scrubTime}
                />
              </div>
            </section>
          </div>
          <div>
            <EffectsPanel />
          </div>
        </div>
      </div>
    </main>
  );
}
