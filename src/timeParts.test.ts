import { describe, it, expect } from "vitest";
import { parseTime, buildTime } from "./time";

describe("parseTime", () => {
  it("splits 24h time into 12h parts", () => {
    expect(parseTime("14:05")).toEqual({ hour12: 2, minute: 5, pm: true });
    expect(parseTime("00:15")).toEqual({ hour12: 12, minute: 15, pm: false });
    expect(parseTime("12:00")).toEqual({ hour12: 12, minute: 0, pm: true });
  });
  it("returns null for invalid input", () => {
    expect(parseTime("")).toBeNull();
    expect(parseTime("99:99")).toBeNull();
  });
});

describe("buildTime", () => {
  it("builds 24h time from 12h parts", () => {
    expect(buildTime(12, 0, false)).toBe("00:00");
    expect(buildTime(12, 0, true)).toBe("12:00");
    expect(buildTime(2, 5, true)).toBe("14:05");
    expect(buildTime(7, 30, false)).toBe("07:30");
  });
  it("round-trips every minute of the day", () => {
    for (let h = 0; h < 24; h++) {
      for (let m = 0; m < 60; m++) {
        const time = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
        const parts = parseTime(time)!;
        expect(buildTime(parts.hour12, parts.minute, parts.pm)).toBe(time);
      }
    }
  });
});