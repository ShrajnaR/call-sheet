import { describe, it, expect } from "vitest";
import { mapsUrl } from "./maps";

describe("mapsUrl", () => {
  it("returns an empty string when nothing is known", () => {
    expect(mapsUrl("", "")).toBe("");
    expect(mapsUrl("  ", " ")).toBe("");
  });

  it("combines location and address and encodes them", () => {
    expect(mapsUrl("Fort Kochi Beach", "12 Harbour Road")).toBe(
      "https://www.google.com/maps/search/?api=1&query=Fort%20Kochi%20Beach%2C%2012%20Harbour%20Road",
    );
  });

  it("works with only one of the two", () => {
    expect(mapsUrl("Riverside Studio", "")).toBe(
      "https://www.google.com/maps/search/?api=1&query=Riverside%20Studio",
    );
  });
});