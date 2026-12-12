import LZString from "lz-string";
import type { CallSheet } from "./types";
import { sanitizeSheet } from "./sanitize";

const PREFIX = "#s=";
const VERSION = 1;

export function encodeSheet(sheet: CallSheet): string {
  const slim = {
    ...sheet,
    scenes: sheet.scenes.map((s) => ({
      number: s.number,
      heading: s.heading,
      description: s.description,
      time: s.time,
    })),
    cast: sheet.cast.map((c) => ({
      name: c.name,
      character: c.character,
      callTime: c.callTime,
      note: c.note,
    })),
  };
  return LZString.compressToEncodedURIComponent(
    JSON.stringify({ v: VERSION, sheet: slim }),
  );
}

export function decodeSheet(encoded: string): CallSheet | null {
  try {
    const json = LZString.decompressFromEncodedURIComponent(encoded);
    if (!json) return null;
    const data: unknown = JSON.parse(json);
    if (typeof data !== "object" || data === null || !("sheet" in data)) return null;
    if (typeof data.sheet !== "object" || data.sheet === null) return null;
    return sanitizeSheet(data.sheet);
  } catch {
    return null;
  }
}

export function isShareHash(hash: string): boolean {
  return hash.startsWith(PREFIX);
}

export function sheetFromHash(hash: string): CallSheet | null {
  if (!isShareHash(hash)) return null;
  return decodeSheet(hash.slice(PREFIX.length));
}

export function shareUrl(sheet: CallSheet, base: string): string {
  return `${base}${PREFIX}${encodeSheet(sheet)}`;
}