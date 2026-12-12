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