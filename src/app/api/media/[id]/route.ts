import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { NextRequest, NextResponse } from "next/server";
import { PRIVATE_MEDIA_VAULT } from "@/lib/media-vault";
import { MediaVariant, verifyMediaSignature } from "@/lib/media-signing";

const IMAGES_DIR = path.join(process.cwd(), "images");

const VARIANT_OPTIONS: Record<MediaVariant, { width: number; quality: number }> = {
  thumb: { width: 420, quality: 75 },
  grid: { width: 720, quality: 78 },
  lightbox: { width: 1400, quality: 84 },
  hero: { width: 1600, quality: 84 },
};

// In-memory cache of resized WebP buffers so repeated requests are instant
const processedCache = new Map<string, Uint8Array>();
const MAX_CACHE_ENTRIES = 120;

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
    variantParam === "thumb" ||
    variantParam === "lightbox" ||
    variantParam === "hero"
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

  const cacheKey = `${id}:${validVariant}:${entry.fileName}`;
  const cached = processedCache.get(cacheKey);
  if (cached) {
    return new NextResponse(Buffer.from(cached), {
      status: 200,
      headers: {
        "Content-Type": "image/webp",
        "Content-Disposition": "inline",
        "Cache-Control": "private, max-age=3600",
        "X-Content-Type-Options": "nosniff",
        "X-Robots-Tag": "noimageindex, noarchive",
      },
    });
  }

  try {
    const rawBuffer = await fs.readFile(resolvedPath);
    const { width, quality } = VARIANT_OPTIONS[validVariant];

    const webpBuffer = await sharp(rawBuffer)
      .rotate()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality })
      .toBuffer();

    if (processedCache.size >= MAX_CACHE_ENTRIES) {
      const oldestKey = processedCache.keys().next().value;
      if (oldestKey) processedCache.delete(oldestKey);
    }
    processedCache.set(cacheKey, webpBuffer);

    return new NextResponse(new Uint8Array(webpBuffer), {
      status: 200,
      headers: {
        "Content-Type": "image/webp",
        "Content-Disposition": "inline",
        "Cache-Control": "private, max-age=3600",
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
