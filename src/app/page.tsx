"use client";

import Link from "next/link";
import { VideoUploader } from "@/components/VideoUploader";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-rose-950 via-rose-950 to-indigo-950">
      <div className="mx-auto max-w-4xl px-6 py-16">
        <header className="mb-16 text-center">
          <h1 className="bg-gradient-to-r from-rose-300 via-pink-300 to-amber-200 bg-clip-text text-5xl font-bold tracking-tight text-transparent sm:text-6xl">
            MyKaraoke.Video
          </h1>
          <p className="mt-4 text-lg text-rose-200/80">
            Upload any video. Add synced lyrics. Create karaoke magic.
          </p>
        </header>

        <section className="mb-16">
          <VideoUploader />
        </section>

        <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: "📤", title: "Upload video or audio", desc: "MP4, WebM, MOV, MP3, WAV, OGG" },
            { icon: "📝", title: "Synced lyrics", desc: "LRC format or manual timing" },
            { icon: "🎤", title: "Karaoke effects", desc: "Vocal removal, key change" },
            { icon: "🔗", title: "Share your videos", desc: "Export and share anywhere" },
          ].map(({ icon, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl border border-rose-400/20 bg-rose-950/30 p-6 transition hover:border-rose-400/40"
            >
              <span className="text-3xl">{icon}</span>
              <h3 className="mt-3 font-semibold text-rose-100">{title}</h3>
              <p className="mt-1 text-sm text-rose-300/70">{desc}</p>
            </div>
          ))}
        </section>

        <footer className="mt-20 flex flex-wrap justify-center gap-6 text-sm text-rose-400/70">
          <Link href="/dashboard" className="hover:text-rose-300">
            Dashboard
          </Link>
          <Link href="/editor" className="hover:text-rose-300">
            Editor
          </Link>
          <Link href="/player" className="hover:text-rose-300">
            Player
          </Link>
        </footer>
      </div>
    </main>
  );
}
