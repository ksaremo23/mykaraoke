/**
 * Video processing utilities for karaoke
 * Server-side: Use FFmpeg via child_process
 * Client-side: Use @ffmpeg/ffmpeg (ffmpeg.wasm)
 */

export interface ProcessOptions {
  removeVocals?: boolean;
  keyShift?: number;
  tempo?: number;
}

/**
 * Placeholder for server-side FFmpeg processing
 * In production, spawn ffmpeg process for audio extraction, vocal removal, etc.
 */
export async function extractAudioFromVideo(videoPath: string): Promise<string> {
  // TODO: Implement with FFmpeg
  // ffmpeg -i input.mp4 -vn -acodec libmp3lame output.mp3
  throw new Error("Server-side FFmpeg not yet implemented");
}

/**
 * Placeholder for vocal removal (center channel extraction)
 */
export async function removeVocals(audioPath: string): Promise<string> {
  // TODO: FFmpeg stereo to mono with phase inversion
  throw new Error("Vocal removal not yet implemented");
}
