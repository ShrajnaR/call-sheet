import type { CastMember, Scene } from "./types";
import { buildTime } from "./time";

export type ParsedScene = Omit<Scene, "id">;
export type ParsedCast = Omit<CastMember, "id">;
export type ParseResult<T> = { items: T[]; skipped: string[] };

const TIME_RE =
  /\b(\d{1,2})[:.](\d{2})\s*(a\.?m\.?|p\.?m\.?)?(?![A-Za-z0-9])|\b(\d{1,2})\s*(a\.?m\.?|p\.?m\.?)(?![A-Za-z0-9])/i;

const HEADING_WITH_TIME_OF_DAY =
  /\b(?:INT\.?\/EXT\.?|EXT\.?\/INT\.?|INT\.?|EXT\.?)\s+[^|;]+?\s*[-–—]\s*(?:DAY|NIGHT|DAWN|DUSK|MORNING|AFTERNOON|EVENING|SUNSET|SUNRISE|CONTINUOUS|LATER)\b/i;

const HEADING_PLAIN = /\b(?:INT\.?\/EXT\.?|EXT\.?\/INT\.?|INT\.?|EXT\.?)\s+[^|,;\-–—]+/i;

const SCENE_PREFIX = /^(?:scene|scn|sc|s)\.?\s*#?\s*(\d{1,3}[A-Za-z]?)\b/i;

const BARE_NUMBER = /^#?(\d{1,3}[A-Za-z]?)\s*(?:[-–—|:.,)]|$)/;

const SPLIT = /\s+[-–—]\s+|\s*[|,;]\s*/;

function tidy(text: string): string {
  return text
    .replace(/\s{2,}/g, " ")
    .replace(/^[\s|,;:\-–—]+|[\s|,;:\-–—]+$/g, "");
}

function to24h(hourText: string, minuteText: string, meridiem: string | undefined): string {
  const hour = Number(hourText);
  const minute = Number(minuteText);
  if (minute > 59) return "";
  if (meridiem) {
    if (hour < 1 || hour > 12) return "";
    return buildTime(hour, minute, meridiem[0].toLowerCase() === "p");
  }
  if (hour > 23) return "";
  return `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

function takeTime(line: string): { time: string; rest: string } {
  const match = TIME_RE.exec(line);
  if (!match) return { time: "", rest: line };
  const time = to24h(match[1] ?? match[4], match[2] ?? "0", match[3] ?? match[5]);
  if (!time) return { time: "", rest: line };
  return { time, rest: line.replace(match[0], " ") };
}

function splitParts(text: string): string[] {
  return text.split(SPLIT).map(tidy).filter(Boolean);
}

function cleanLines(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((raw) => raw.replace(/^\s*[-*•]\s+/, "").trim())
    .filter(Boolean);
}

function parseSceneLine(line: string): ParsedScene | null {
  const { time, rest: afterTime } = takeTime(line);
  let rest = afterTime;

  let heading = "";
  const headingMatch = HEADING_WITH_TIME_OF_DAY.exec(rest) ?? HEADING_PLAIN.exec(rest);
  if (headingMatch) {
    heading = tidy(headingMatch[0]).toUpperCase();
    rest = rest.replace(headingMatch[0], " ");
  }

  rest = tidy(rest);
  let number = "";
  const numberMatch = SCENE_PREFIX.exec(rest) ?? BARE_NUMBER.exec(rest);
  if (numberMatch) {
    number = numberMatch[1].toUpperCase();
    rest = tidy(rest.slice(numberMatch[0].length));
  }

  if (!time && !number && !heading) return null;
  return { number, heading, description: rest, time };
}

function parseCastLine(line: string): ParsedCast | null {
  if (/:\s*$/.test(line)) return null;
  const { time, rest } = takeTime(line);
  const text = tidy(rest);
  if (!text) return null;

  let name: string;
  let character: string;
  let note: string;

  const asMatch = /^(.+?)\s+as\s+(.+)$/i.exec(text);
  const parenMatch = /^(.+?)\s*\(([^)]+)\)\s*(.*)$/.exec(text);

  if (asMatch) {
    const parts = splitParts(asMatch[2]);
    name = asMatch[1];
    character = parts[0] ?? "";
    note = parts.slice(1).join(", ");
  } else if (parenMatch) {
    name = parenMatch[1];
    character = parenMatch[2];
    note = parenMatch[3];
  } else {
    const parts = splitParts(text);
    name = parts[0] ?? "";
    character = parts[1] ?? "";
    note = parts.slice(2).join(", ");
  }

  name = tidy(name);
  if (!name) return null;
  return { name, character: tidy(character), callTime: time, note: tidy(note) };
}

export function parseScenes(text: string): ParseResult<ParsedScene> {
  const items: ParsedScene[] = [];
  const skipped: string[] = [];
  for (const line of cleanLines(text)) {
    const scene = parseSceneLine(line);
    if (scene) items.push(scene);
    else skipped.push(line);
  }
  return { items, skipped };
}

export function parseCast(text: string): ParseResult<ParsedCast> {
  const items: ParsedCast[] = [];
  const skipped: string[] = [];
  for (const line of cleanLines(text)) {
    const member = parseCastLine(line);
    if (member) items.push(member);
    else skipped.push(line);
  }
  return { items, skipped };
}