"use client";

import { useRef, useEffect, useState } from "react";
import type { LyricLine } from "./LyricsEditor";

export function KaraokePlayer({
  mediaUrl,
  mediaType = "video",
  lyrics,
}: {
  mediaUrl: string | null;
  mediaType?: "video" | "audio";
  lyrics: LyricLine[];
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const currentLine = lyrics.find(
    (l) => currentTime >= l.startTime && currentTime < l.endTime
  );

  useEffect(() => {
    const el = mediaType === "audio" ? audioRef.current : videoRef.current;
    if (!el) return;
    const onTimeUpdate = () => setCurrentTime(el.currentTime);
    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    el.addEventListener("timeupdate", onTimeUpdate);
    el.addEventListener("play", onPlay);
    el.addEventListener("pause", onPause);
    return () => {
      el.removeEventListener("timeupdate", onTimeUpdate);
      el.removeEventListener("play", onPlay);
      el.removeEventListener("pause", onPause);
    };
  }, [mediaUrl, mediaType]);

  return (
    <div className="flex flex-col gap-4">
      <div className="relative overflow-hidden rounded-2xl bg-black">
        {mediaType === "audio" ? (
          <div className="flex items-center justify-center bg-rose-950/60 py-12 px-6">
            <audio
              ref={audioRef}
              src={mediaUrl || undefined}
              controls
              className="w-full max-w-md"
            />
          </div>
        ) : (
          <video
            ref={videoRef}
            src={mediaUrl || undefined}
            controls
            className="w-full"
          />
        )}
        {!mediaUrl && (
          <div className="absolute inset-0 flex items-center justify-center bg-rose-950/80">
            <p className="text-rose-300/80">Add a video or audio to get started</p>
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
