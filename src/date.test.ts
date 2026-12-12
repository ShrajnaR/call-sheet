import { describe, it, expect } from "vitest";
import { daysInMonth, parseDate, buildDate, formatDate } from "./date";

describe("daysInMonth", () => {
  it("handles month lengths and leap years", () => {
    expect(daysInMonth(2027, 1)).toBe(31);
    expect(daysInMonth(2027, 2)).toBe(28);
    expect(daysInMonth(2028, 2)).toBe(29);
    expect(daysInMonth(2027, 4)).toBe(30);
  });
});

describe("parseDate", () => {
  it("parses valid dates", () => {
    expect(parseDate("2027-01-12")).toEqual({ year: 2027, month: 1, day: 12 });
  });
  it("rejects invalid dates", () => {
    expect(parseDate("")).toBeNull();
    expect(parseDate("2027-02-30")).toBeNull();
    expect(parseDate("2027-13-01")).toBeNull();
  });
});

describe("buildDate", () => {
  it("builds YYYY-MM-DD and clamps the day to the month length", () => {
    expect(buildDate(2027, 1, 12)).toBe("2027-01-12");
    expect(buildDate(2027, 2, 31)).toBe("2027-02-28");
  });
});

describe("formatDate", () => {
  it("formats with the weekday", () => {
    expect(formatDate("2027-01-12")).toBe("Tue, 12 Jan 2027");
  });
  it("leaves invalid input unchanged", () => {
    expect(formatDate("")).toBe("");
  });
});