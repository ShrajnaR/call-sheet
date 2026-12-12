import { describe, it, expect } from "vitest";
import { isBlank } from "./validate";
import { emptySheet } from "./types";

describe("isBlank", () => {
  it("is true for an empty or whitespace-only sheet", () => {
    expect(isBlank(emptySheet())).toBe(true);
    expect(isBlank({ ...emptySheet(), title: "   " })).toBe(true);
  });

  it("is false once anything is entered", () => {
    expect(isBlank({ ...emptySheet(), title: "Night Train" })).toBe(false);
    expect(
      isBlank({
        ...emptySheet(),
        scenes: [{ id: "1", number: "", heading: "", description: "", time: "" }],
      }),
    ).toBe(false);
  });
});