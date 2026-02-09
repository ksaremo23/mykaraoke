"use client";

import { useRef, useEffect, useState } from "react";
import type { LyricLine } from "./LyricsEditor";

export function KaraokePlayer({
  videoUrl,
  lyrics,
}: {
  videoUrl: string | null;
  lyrics: LyricLine[];
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const currentLine = lyrics.find(
    (l) => currentTime >= l.startTime && currentTime < l.endTime
  );

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const onTimeUpdate = () => setCurrentTime(video.currentTime);
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    video.addEventListener("timeupdate", onTimeUpdate);
    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);
    return () => {
      video.removeEventListener("timeupdate", onTimeUpdate);
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
    };
  }, []);

  return (
    <div className="flex flex-col gap-4">
      <div className="relative overflow-hidden rounded-2xl bg-black">
        <video
          ref={videoRef}
          src={videoUrl || undefined}
          controls
          className="w-full"
        />
        {!videoUrl && (
          <div className="absolute inset-0 flex items-center justify-center bg-rose-950/80">
            <p className="text-rose-300/80">Add a video to get started</p>
          </div>
        )}
      </div>
      <div className="min-h-[4.5rem] rounded-xl border border-rose-400/20 bg-rose-950/40 px-6 py-4">
        <p
          className={`text-center text-xl font-semibold transition-colors ${
            currentLine ? "text-rose-100" : "text-rose-400/60"
          }`}
        >
          {currentLine?.text || (isPlaying ? "..." : "Lyrics will appear here")}
        </p>
        <p className="mt-1 text-center text-sm text-rose-500/80 tabular-nums">
          {currentTime.toFixed(1)}s
        </p>
      </div>
      {lyrics.length > 0 && (
        <div className="flex max-h-32 flex-wrap justify-center gap-2">
          {lyrics.map((l, i) => (
            <span
              key={i}
              className={`rounded-lg px-2 py-1 text-xs transition ${
                currentTime >= l.startTime && currentTime < l.endTime
                  ? "bg-rose-500/40 text-rose-100"
                  : "bg-rose-900/30 text-rose-300/60"
              }`}
            >
              {l.text}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
