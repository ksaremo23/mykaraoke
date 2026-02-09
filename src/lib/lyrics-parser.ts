export interface ParsedLyric {
  text: string;
  startTime: number;
  endTime?: number;
}

/**
 * Parse LRC format lyrics
 * Format: [mm:ss.xx] Lyric text
 */
export function parseLrc(lrcContent: string): ParsedLyric[] {
  const lines = lrcContent.split("\n").filter(Boolean);
  const result: ParsedLyric[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const timeMatch = line.match(/^\[(\d{2}):(\d{2})(?:\.(\d{2,3}))?\]\s*(.*)$/);
    if (timeMatch) {
      const [, min, sec, ms = "00", text] = timeMatch;
      const startTime =
        parseInt(min, 10) * 60 +
        parseInt(sec, 10) +
        parseInt(ms.padEnd(3, "0"), 10) / 1000;
      const next = result[result.length - 1];
      if (next) next.endTime = startTime;
      result.push({ text: text.trim(), startTime });
    }
  }

  if (result.length > 0 && result[result.length - 1]) {
    const last = result[result.length - 1];
    last.endTime = last.startTime + 4;
  }
  return result;
}

/**
 * Convert lyrics to WebVTT format for video captions
 */
export function lyricsToWebVTT(lyrics: ParsedLyric[]): string {
  const lines = ["WEBVTT", ""];
  for (const lyric of lyrics) {
    const start = formatVttTime(lyric.startTime);
    const end = formatVttTime(lyric.endTime ?? lyric.startTime + 4);
    lines.push(`${start} --> ${end}`);
    lines.push(lyric.text);
    lines.push("");
  }
  return lines.join("\n");
}

function formatVttTime(seconds: number): string {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  const ms = Math.floor((seconds % 1) * 1000);
  return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}.${ms.toString().padStart(3, "0")}`;
}
