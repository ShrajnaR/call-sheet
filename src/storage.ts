import type { CallSheet } from "./types";
import { sanitizeSheet } from "./sanitize";

export const STORAGE_KEY = "callsheet:v1";

export function loadSheet(): CallSheet {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return sanitizeSheet(raw ? JSON.parse(raw) : null);
  } catch {
    return sanitizeSheet(null);
  }
}

export function saveSheet(sheet: CallSheet): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sheet));
    return true;
  } catch {
    return false;
  }
}