import fs from "node:fs/promises";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { PRIVATE_MEDIA_VAULT } from "@/lib/media-vault";
import { MediaVariant, verifyMediaSignature } from "@/lib/media-signing";

const IMAGES_DIR = path.join(process.cwd(), "images");

const MIME_TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
};

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const { searchParams } = new URL(request.url);
  const variantParam = (searchParams.get("variant") || "grid") as MediaVariant;
  const expParam = searchParams.get("exp");
  const sigParam = searchParams.get("sig");

  const validVariant: MediaVariant =
    variantParam === "lightbox" || variantParam === "hero"
      ? variantParam
      : "grid";

  if (!verifyMediaSignature(id, validVariant, expParam, sigParam)) {
    return NextResponse.json(
      { error: "Invalid or expired media signature" },
      { status: 403 }
    );
  }

  const entry = PRIVATE_MEDIA_VAULT[id];
  if (!entry) {
    return NextResponse.json({ error: "Media not found" }, { status: 404 });
  }

  const resolvedPath = path.resolve(IMAGES_DIR, entry.fileName);
  if (!resolvedPath.startsWith(IMAGES_DIR + path.sep)) {
    return NextResponse.json({ error: "Forbidden path" }, { status: 403 });
  }

  try {
    const fileBuffer = await fs.readFile(resolvedPath);
    const ext = path.extname(entry.fileName).toLowerCase();
    const contentType = MIME_TYPES[ext] || "image/jpeg";

    return new NextResponse(fileBuffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Content-Disposition": "inline",
        "Cache-Control": "private, max-age=60, must-revalidate",
        "X-Content-Type-Options": "nosniff",
        "X-Robots-Tag": "noimageindex, noarchive",
      },
    });
  } catch {
    return NextResponse.json(
      { error: "Media file unavailable" },
      { status: 404 }
    );
  }
}
