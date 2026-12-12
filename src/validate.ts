import type { CallSheet } from "./types";
import { isValidTime } from "./time";

export function sheetIssues(sheet: CallSheet): string[] {
  const issues: string[] = [];
  if (!sheet.title.trim()) issues.push("Add a production title");
  if (!sheet.date) issues.push("Choose the shoot date");
  if (!sheet.location.trim()) issues.push("Add the location");
  if (!isValidTime(sheet.generalCall)) issues.push("Set the general call time");
  return issues;
}

export function isBlank(sheet: CallSheet): boolean {
  const { scenes, cast, ...fields } = sheet;
  return (
    scenes.length === 0 &&
    cast.length === 0 &&
    Object.values(fields).every((value) => value.trim() === "")
  );
}