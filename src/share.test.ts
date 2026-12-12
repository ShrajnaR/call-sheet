import { describe, it, expect } from "vitest";
import LZString from "lz-string";
import { decodeSheet, encodeSheet, isShareHash, sheetFromHash, shareUrl } from "./share";
import { exampleSheet } from "./example";
import { emptySheet } from "./types";

describe("share link", () => {
  it("round-trips a sheet without losing content", () => {
    const sheet = exampleSheet();
    const decoded = decodeSheet(encodeSheet(sheet))!;
    expect(decoded.title).toBe(sheet.title);
    expect(decoded.date).toBe(sheet.date);
    expect(decoded.notes).toBe(sheet.notes);
    expect(decoded.scenes.map((s) => [s.number, s.heading, s.description, s.time])).toEqual(
      sheet.scenes.map((s) => [s.number, s.heading, s.description, s.time]),
    );
    expect(decoded.cast.map((c) => [c.name, c.character, c.callTime, c.note])).toEqual(
      sheet.cast.map((c) => [c.name, c.character, c.callTime, c.note]),
    );
  });

  it("assigns fresh ids when decoding", () => {
    const decoded = decodeSheet(encodeSheet(exampleSheet()))!;
    expect(decoded.scenes.every((s) => s.id !== "")).toBe(true);
  });

  it("keeps Malayalam text intact", () => {
    const sheet = { ...emptySheet(), title: "കായൽ രാത്രി", location: "ഫോർട്ട് കൊച്ചി" };
    const decoded = decodeSheet(encodeSheet(sheet))!;
    expect(decoded.title).toBe("കായൽ രാത്രി");
    expect(decoded.location).toBe("ഫോർട്ട് കൊച്ചി");
  });

  it("keeps the example link short enough for chat apps", () => {
    expect(encodeSheet(exampleSheet()).length).toBeLessThan(1500);
  });

  it("returns null for damaged or unrelated data", () => {
    expect(decodeSheet("")).toBeNull();
    expect(decodeSheet("not a valid link")).toBeNull();
    expect(decodeSheet(LZString.compressToEncodedURIComponent("[1,2]"))).toBeNull();
    expect(
      decodeSheet(LZString.compressToEncodedURIComponent('{"v":1,"sheet":"x"}')),
    ).toBeNull();
  });

  it("builds and reads share urls", () => {
    const sheet = exampleSheet();
    const url = shareUrl(sheet, "https://call-sheet.app/");
    expect(url.startsWith("https://call-sheet.app/#s=")).toBe(true);
    const hash = url.slice(url.indexOf("#"));
    expect(isShareHash(hash)).toBe(true);
    expect(sheetFromHash(hash)?.title).toBe(sheet.title);
  });

  it("ignores hashes that are not share links", () => {
    expect(isShareHash("")).toBe(false);
    expect(isShareHash("#other")).toBe(false);
    expect(sheetFromHash("#other")).toBeNull();
  });
});