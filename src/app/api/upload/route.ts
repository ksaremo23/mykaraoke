import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const video = formData.get("video") as File | null;

    if (!video || !video.type.startsWith("video/")) {
      return NextResponse.json(
        { error: "Invalid video file" },
        { status: 400 }
      );
    }

    // In production: save to Cloudflare R2, AWS S3, or similar
    // For now, we acknowledge the upload and return a placeholder URL
    const buffer = Buffer.from(await video.arrayBuffer());
    const size = buffer.length;

    return NextResponse.json({
      success: true,
      filename: video.name,
      size,
      message: "Upload received. Video processing pipeline will be connected.",
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: "Upload failed" },
      { status: 500 }
    );
  }
}
