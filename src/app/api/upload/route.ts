import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = (formData.get("video") ?? formData.get("audio")) as File | null;

    const isValid =
      file &&
      (file.type.startsWith("video/") || file.type.startsWith("audio/"));

    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid video or audio file" },
        { status: 400 }
      );
    }

    // In production: save to Cloudflare R2, AWS S3, or similar
    // For now, we acknowledge the upload and return a placeholder URL
    const buffer = Buffer.from(await file.arrayBuffer());
    const size = buffer.length;

    return NextResponse.json({
      success: true,
      filename: file.name,
      size,
      type: file.type.startsWith("audio/") ? "audio" : "video",
      message: "Upload received. Processing pipeline will be connected.",
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: "Upload failed" },
      { status: 500 }
    );
  }
}
