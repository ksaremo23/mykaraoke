"use client";

import { useState } from "react";

export interface LyricLine {
  text: string;
  startTime: number;
  endTime: number;
}

export function LyricsEditor({
  lyrics,
  onLyricsChange,
  currentTime = 0,
}: {
  lyrics: LyricLine[];
  onLyricsChange: (lyrics: LyricLine[]) => void;
  currentTime?: number;
}) {
  const [rawText, setRawText] = useState(
    lyrics.map((l) => l.text).join("\n") || ""
  );
  const [editingLine, setEditingLine] = useState<number | null>(null);

  const handleParseLrc = () => {
    const lines = rawText.split("\n").filter(Boolean);
    const parsed: LyricLine[] = lines.map((text, i) => ({
      text,
      startTime: lyrics[i]?.startTime ?? i * 3,
      endTime: lyrics[i]?.endTime ?? (i + 1) * 3,
    }));
    onLyricsChange(parsed);
  };

  const handleSetTimestamp = (index: number, time: number) => {
    const updated = [...lyrics];
    if (!updated[index]) return;
    updated[index] = {
      ...updated[index],
      startTime: time,
      endTime: updated[index].endTime || time + 3,
    };
    onLyricsChange(updated);
  };

  return (
    <div className="flex flex-col gap-4">
      <div>
        <label className="mb-2 block text-sm font-medium text-rose-200/90">
          Paste lyrics (one line per row)
        </label>
        <textarea
          value={rawText}
          onChange={(e) => setRawText(e.target.value)}
          placeholder="Line 1&#10;Line 2&#10;Line 3..."
          rows={6}
          className="w-full rounded-xl border border-rose-400/30 bg-rose-950/30 px-4 py-3 text-rose-100 placeholder-rose-400/40 focus:border-rose-400 focus:outline-none focus:ring-2 focus:ring-rose-400/30"
        />
        <button
          onClick={handleParseLrc}
          className="mt-2 rounded-lg bg-rose-500/80 px-4 py-2 text-sm font-medium text-white hover:bg-rose-500"
        >
          Parse & Sync
        </button>
      </div>
      {lyrics.length > 0 && (
        <div className="space-y-1">
          <p className="text-sm text-rose-300/70">
            Click a line to set timestamp at current time ({currentTime.toFixed(1)}s)
          </p>
          <div className="max-h-64 space-y-1 overflow-y-auto rounded-xl border border-rose-400/20 bg-rose-950/20 p-2">
            {lyrics.map((line, i) => (
              <div
                key={i}
                onClick={() => handleSetTimestamp(i, currentTime)}
                className={`
                  cursor-pointer rounded-lg px-3 py-2 text-sm transition
                  ${editingLine === i ? "bg-rose-500/30" : "hover:bg-rose-500/10"}
                  ${currentTime >= line.startTime && currentTime < line.endTime ? "text-rose-300 font-semibold" : "text-rose-200/80"}
                `}
              >
                <span className="text-rose-500/80 tabular-nums">
                  [{line.startTime.toFixed(1)}s]
                </span>{" "}
                {line.text}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
