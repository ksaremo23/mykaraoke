import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = (formData.get("video") ?? formData.get("audio")) as File | null;
    const lyrics = formData.get("lyrics") as string | null;

    if (!file) {
      return NextResponse.json(
        { error: "No video or audio provided" },
        { status: 400 }
      );
    }

    const isValid =
      file.type.startsWith("video/") || file.type.startsWith("audio/");
    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid video or audio file" },
        { status: 400 }
      );
    }

    // TODO: Integrate FFmpeg for:
    // 1. Extract audio from video (or use audio as-is)
    // 2. Apply effects (vocal removal, key change, tempo)
    // 3. Burn lyrics into video or generate WebVTT
    // 4. Return processed media URL

    return NextResponse.json({
      success: true,
      message: "Processing pipeline placeholder. Connect FFmpeg for full processing.",
      originalFilename: file.name,
      type: file.type.startsWith("audio/") ? "audio" : "video",
      lyricsProvided: !!lyrics,
    });
  } catch (error) {
    console.error("Process error:", error);
    return NextResponse.json(
      { error: "Processing failed" },
      { status: 500 }
    );
  }
}
