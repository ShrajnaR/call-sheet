import { describe, it, expect } from "vitest";
import { sanitizeSheet } from "./sanitize";
import { emptySheet } from "./types";

describe("sanitizeSheet", () => {
  it("returns an empty sheet for non-objects", () => {
    expect(sanitizeSheet(null)).toEqual(emptySheet());
    expect(sanitizeSheet("hello")).toEqual(emptySheet());
    expect(sanitizeSheet([1, 2])).toEqual(emptySheet());
  });

  it("keeps valid fields and fills missing ones", () => {
    const sheet = sanitizeSheet({ title: "Night Train", date: "2026-12-20" });
    expect(sheet.title).toBe("Night Train");
    expect(sheet.date).toBe("2026-12-20");
    expect(sheet.location).toBe("");
    expect(sheet.scenes).toEqual([]);
  });

  it("drops values of the wrong type", () => {
    expect(sanitizeSheet({ title: 42, scenes: "nope" })).toEqual(emptySheet());
  });

  it("cleans scenes and cast and assigns missing ids", () => {
    const sheet = sanitizeSheet({
      scenes: [{ number: "1", time: "08:00" }, null, "x"],
      cast: [{ name: "Asha", callTime: "07:00" }, 5],
    });
    expect(sheet.scenes).toHaveLength(1);
    expect(sheet.scenes[0].number).toBe("1");
    expect(sheet.scenes[0].id).not.toBe("");
    expect(sheet.cast).toHaveLength(1);
    expect(sheet.cast[0].name).toBe("Asha");
    expect(sheet.cast[0].note).toBe("");
  });
});