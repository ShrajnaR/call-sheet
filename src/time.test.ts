import { describe, it, expect } from "vitest";
import { toMinutes, isValidTime, formatTime, sortByTime } from "./time";

describe("toMinutes", () => {
  it("converts HH:MM to minutes", () => {
    expect(toMinutes("07:30")).toBe(450);
    expect(toMinutes("00:00")).toBe(0);
  });
  it("returns Infinity for invalid input", () => {
    expect(toMinutes("")).toBe(Infinity);
    expect(toMinutes("25:00")).toBe(Infinity);
    expect(toMinutes("abc")).toBe(Infinity);
  });
});

describe("isValidTime", () => {
  it("accepts real times and rejects bad ones", () => {
    expect(isValidTime("06:15")).toBe(true);
    expect(isValidTime("6:15")).toBe(true);
    expect(isValidTime("")).toBe(false);
    expect(isValidTime("24:00")).toBe(false);
  });
});

describe("formatTime", () => {
  it("formats to 12-hour time", () => {
    expect(formatTime("14:05")).toBe("2:05 PM");
    expect(formatTime("00:15")).toBe("12:15 AM");
    expect(formatTime("12:00")).toBe("12:00 PM");
  });
  it("leaves invalid input unchanged", () => {
    expect(formatTime("")).toBe("");
  });
});

describe("sortByTime", () => {
  it("sorts earliest first and puts missing times last", () => {
    const items = [{ t: "09:00" }, { t: "" }, { t: "06:30" }];
    expect(sortByTime(items, (i) => i.t).map((i) => i.t)).toEqual(["06:30", "09:00", ""]);
  });
  it("keeps original order for equal times", () => {
    const items = [
      { id: "a", t: "" },
      { id: "b", t: "" },
      { id: "c", t: "08:00" },
    ];
    expect(sortByTime(items, (i) => i.t).map((i) => i.id)).toEqual(["c", "a", "b"]);
  });
  it("does not modify the original array", () => {
    const items = [{ t: "09:00" }, { t: "06:30" }];
    sortByTime(items, (i) => i.t);
    expect(items[0].t).toBe("09:00");
  });
});