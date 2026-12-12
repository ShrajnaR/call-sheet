import { describe, it, expect } from "vitest";
import { exampleSheet } from "./example";
import { sheetIssues } from "./validate";
import { sortByTime } from "./time";

describe("exampleSheet", () => {
  it("is a complete sheet", () => {
    expect(sheetIssues(exampleSheet())).toEqual([]);
  });

  it("has scenes entered out of order, so sorting is visible", () => {
    const sheet = exampleSheet();
    const sorted = sortByTime(sheet.scenes, (s) => s.time).map((s) => s.number);
    expect(sorted).toEqual(["9", "15", "21A"]);
    expect(sheet.scenes.map((s) => s.number)).not.toEqual(sorted);
  });

  it("creates fresh ids on every call", () => {
    const a = exampleSheet();
    const b = exampleSheet();
    expect(a.scenes[0].id).not.toBe(b.scenes[0].id);
  });
});