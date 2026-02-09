"use client";

import Link from "next/link";
import { VideoUploader } from "@/components/VideoUploader";

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-rose-950 via-rose-950 to-indigo-950">
      <div className="mx-auto max-w-4xl px-6 py-12">
        <nav className="mb-12 flex items-center gap-6">
          <Link
            href="/"
            className="text-rose-300/80 hover:text-rose-200"
          >
            ← Home
          </Link>
          <h1 className="text-xl font-semibold text-rose-100">Dashboard</h1>
        </nav>
        <section>
          <h2 className="mb-4 text-lg font-medium text-rose-200">
            Upload a new video
          </h2>
          <VideoUploader />
        </section>
        <section className="mt-12">
          <h2 className="mb-4 text-lg font-medium text-rose-200">
            Recent projects
          </h2>
          <div className="rounded-xl border border-rose-400/20 bg-rose-950/20 p-8 text-center text-rose-400/60">
            No projects yet. Upload a video to get started.
          </div>
        </section>
      </div>
    </main>
  );
}
