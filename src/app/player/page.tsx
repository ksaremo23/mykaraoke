"use client";

import Link from "next/link";
import { KaraokePlayer } from "@/components/KaraokePlayer";

const sampleLyrics = [
  { text: "First line of the song", startTime: 0, endTime: 3 },
  { text: "Second line here", startTime: 3, endTime: 6 },
  { text: "Third line continues", startTime: 6, endTime: 9 },
  { text: "And the chorus begins...", startTime: 9, endTime: 12 },
];

export default function PlayerPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-rose-950 via-rose-950 to-indigo-950">
      <div className="mx-auto max-w-3xl px-6 py-12">
        <nav className="mb-12 flex items-center gap-6">
          <Link href="/" className="text-rose-300/80 hover:text-rose-200">
            ← Home
          </Link>
          <h1 className="text-xl font-semibold text-rose-100">
            Karaoke Player
          </h1>
        </nav>
        <KaraokePlayer mediaUrl={null} mediaType="video" lyrics={sampleLyrics} />
        <p className="mt-4 text-center text-sm text-rose-400/60">
          Add a video or audio in the editor to see synced lyrics in action.
        </p>
      </div>
    </main>
  );
}
