import "server-only";
import crypto from "node:crypto";

const MEDIA_SIGNING_SECRET =
  process.env.MEDIA_SIGNING_SECRET || "julian-vance-atelier-dev-signing-key-2026";

export type MediaVariant = "thumb" | "grid" | "lightbox" | "hero";

export function signMediaUrl(
  id: string,
  variant: MediaVariant = "grid",
  expiresAtMs?: number
): string {
  // Round expiry to 2-hour buckets so URLs remain cacheable within a session
  const twoHours = 2 * 60 * 60 * 1000;
  const exp =
    expiresAtMs ?? Math.ceil(Date.now() / twoHours) * twoHours + twoHours;
  const payload = `${id}:${variant}:${exp}`;
  const sig = crypto
    .createHmac("sha256", MEDIA_SIGNING_SECRET)
    .update(payload)
    .digest("hex")
    .slice(0, 24);

  return `/api/media/${encodeURIComponent(id)}?variant=${variant}&exp=${exp}&sig=${sig}`;
}

export function verifyMediaSignature(
  id: string,
  variant: MediaVariant,
  expParam: string | null,
  sigParam: string | null
): boolean {
  if (!expParam || !sigParam) return false;
  const exp = Number(expParam);
  if (!Number.isFinite(exp) || Date.now() > exp) return false;

  const payload = `${id}:${variant}:${exp}`;
  const expected = crypto
    .createHmac("sha256", MEDIA_SIGNING_SECRET)
    .update(payload)
    .digest("hex")
    .slice(0, 24);

  const sigBuf = Buffer.from(sigParam);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length) return false;
  return crypto.timingSafeEqual(sigBuf, expBuf);
}
