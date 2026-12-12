import { emptySheet } from "./types";
import type { CallSheet, CastMember, Scene } from "./types";
import { newId } from "./id";

type Obj = Record<string, unknown>;

const isObj = (v: unknown): v is Obj =>
  typeof v === "object" && v !== null && !Array.isArray(v);

const str = (v: unknown): string => (typeof v === "string" ? v : "");

function sanitizeScene(v: unknown): Scene | null {
  if (!isObj(v)) return null;
  return {
    id: str(v.id) || newId(),
    number: str(v.number),
    heading: str(v.heading),
    description: str(v.description),
    time: str(v.time),
  };
}

function sanitizeCast(v: unknown): CastMember | null {
  if (!isObj(v)) return null;
  return {
    id: str(v.id) || newId(),
    name: str(v.name),
    character: str(v.character),
    callTime: str(v.callTime),
    note: str(v.note),
  };
}

export function sanitizeSheet(input: unknown): CallSheet {
  if (!isObj(input)) return emptySheet();
  return {
    title: str(input.title),
    dayLabel: str(input.dayLabel),
    date: str(input.date),
    location: str(input.location),
    address: str(input.address),
    generalCall: str(input.generalCall),
    hospital: str(input.hospital),
    notes: str(input.notes),
    scenes: Array.isArray(input.scenes)
      ? input.scenes.map(sanitizeScene).filter((s): s is Scene => s !== null)
      : [],
    cast: Array.isArray(input.cast)
      ? input.cast.map(sanitizeCast).filter((c): c is CastMember => c !== null)
      : [],
  };
}