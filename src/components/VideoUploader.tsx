"use client";

import { useState, useCallback } from "react";

export function VideoUploader() {
  const [file, setFile] = useState<File | null>(null);
  const [progress, setProgress] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const isAudio = (f: File) => f.type.startsWith("audio/");
  const isVideo = (f: File) => f.type.startsWith("video/");
  const isValidMedia = (f: File) => isAudio(f) || isVideo(f);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && isValidMedia(droppedFile)) {
      setFile(droppedFile);
      setPreviewUrl(URL.createObjectURL(droppedFile));
    }
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected && isValidMedia(selected)) {
      setFile(selected);
      setPreviewUrl(URL.createObjectURL(selected));
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setIsProcessing(true);
    setProgress(0);

    const formData = new FormData();
    formData.append(isAudio(file) ? "audio" : "video", file);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      if (res.ok) {
        setProgress(100);
      }
    } catch (error) {
      console.error("Upload failed:", error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setProgress(0);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
  };

  return (
    <div className="w-full max-w-2xl">
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        className={`
          relative overflow-hidden rounded-2xl border-2 border-dashed transition-all
          ${file ? "border-rose-400/60 bg-rose-500/5" : "border-rose-300/40 bg-rose-500/5 hover:border-rose-400/60"}
        `}
      >
        <input
          type="file"
          accept="video/*,audio/*"
          onChange={handleFileChange}
          className="absolute inset-0 cursor-pointer opacity-0"
        />
        <div className="flex flex-col items-center justify-center gap-4 py-16 px-8">
          {previewUrl && file ? (
            <div className="relative w-full max-w-md">
              {isAudio(file) ? (
                <div className="rounded-xl bg-black/80 p-6">
                  <audio
                    src={previewUrl}
                    controls
                    className="w-full"
                  />
                </div>
              ) : (
                <video
                  src={previewUrl}
                  controls
                  className="w-full rounded-xl bg-black"
                />
              )}
              <p className="mt-2 truncate text-center text-sm text-rose-200/90">
                {file.name}
              </p>
            </div>
          ) : (
            <>
              <div className="rounded-full bg-rose-500/20 p-4">
                <svg
                  className="h-12 w-12 text-rose-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                  />
                </svg>
              </div>
              <p className="text-center text-lg font-medium text-rose-100">
                Drop your video or audio here or click to browse
              </p>
              <p className="text-sm text-rose-300/70">
                Video: MP4, WebM, MOV • Audio: MP3, WAV, OGG, M4A
              </p>
            </>
          )}
        </div>
      </div>
      {file && (
        <div className="mt-4 flex items-center gap-3">
          <button
            onClick={handleUpload}
            disabled={isProcessing}
            className="rounded-xl bg-rose-500 px-6 py-2.5 font-semibold text-white transition hover:bg-rose-400 disabled:opacity-50"
          >
            {isProcessing ? "Processing..." : "Process"}
          </button>
          <button
            onClick={handleReset}
            className="rounded-xl border border-rose-400/50 px-4 py-2.5 text-rose-200 transition hover:bg-rose-500/20"
          >
            Clear
          </button>
          {isProcessing && (
            <div className="flex-1">
              <div className="h-2 overflow-hidden rounded-full bg-rose-900/50">
                <div
                  className="h-full bg-rose-400 transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
